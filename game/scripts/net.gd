extends Node
## Network session (autoload "Net"): host or join a game, keep the player list.
##
## One player hosts (ENet, UDP port 7777) and up to 5 others join, over LAN or a
## free VPN such as Tailscale or ZeroTier. The host keeps the session state:
## the player list, who plays which traveler, and (in village.gd) day/night.
## Each player moves their own traveler; positions are shared with everyone.

signal players_changed
signal session_started
signal session_failed(reason: String)
signal session_ended(reason: String)

const PORT := 7777
const MAX_PLAYERS := 6
const CHARACTERS := ["htet", "may_thu", "zaw", "su_lae", "daw_khin_mya", "kaung"]
const CHARACTER_NAMES := {
	"htet": "Htet Aung", "may_thu": "May Thu Kyaw", "zaw": "Zaw Min Htike",
	"su_lae": "Su Lae Yee", "daw_khin_mya": "Daw Khin Mya", "kaung": "Kaung Khant",
}

## peer id -> {"name": String, "char": String, "slot": int, "opt": int}
## ("opt", milestone 11: which of the face's three abilities, 0–2)
var players := {}
var my_name := "Player"
var my_char := ""          # preferred traveler id, or "" for any
var my_opt := 0            # milestone 11: preferred ability option (0–2)
var online := false        # true when hosting or connected
var solo := false
## False while a match is running: new players wait for the next match.
var accepting := true


func _ready() -> void:
	multiplayer.peer_disconnected.connect(_on_peer_disconnected)
	multiplayer.connected_to_server.connect(_on_connected)
	multiplayer.connection_failed.connect(_on_connection_failed)
	multiplayer.server_disconnected.connect(_on_server_disconnected)


func host(port := PORT, bind_ip := "*") -> Error:
	var peer := ENetMultiplayerPeer.new()
	peer.set_bind_ip(bind_ip)
	var err := peer.create_server(port, MAX_PLAYERS - 1)
	if err != OK:
		return err
	multiplayer.multiplayer_peer = peer
	online = true
	players.clear()
	_add_player(1, my_name, my_char, my_opt)
	session_started.emit()
	return OK


func join(address: String, port := PORT) -> Error:
	var peer := ENetMultiplayerPeer.new()
	var err := peer.create_client(address.strip_edges(), port)
	if err != OK:
		return err
	multiplayer.multiplayer_peer = peer
	return OK


## Play alone without a network (for testing the map).
func start_solo() -> void:
	solo = true
	players.clear()
	_add_player(1, my_name, my_char, my_opt)
	session_started.emit()


func leave() -> void:
	if multiplayer.multiplayer_peer:
		multiplayer.multiplayer_peer.close()
	multiplayer.multiplayer_peer = OfflineMultiplayerPeer.new()
	_reset()


func is_host() -> bool:
	return solo or (online and multiplayer.is_server())


## IPv4 addresses friends can use to join this computer.
func local_addresses() -> Array[String]:
	var out: Array[String] = []
	for a in IP.get_local_addresses():
		if a.contains(".") and not a.begins_with("127.") and not a.begins_with("169.254."):
			out.append(a + ("  (Tailscale)" if a.begins_with("100.") else ""))
	return out


func _reset() -> void:
	online = false
	solo = false
	players.clear()
	players_changed.emit()


func _on_connected() -> void:
	online = true
	_register.rpc_id(1, my_name, my_char, my_opt)
	session_started.emit()


func _on_connection_failed() -> void:
	multiplayer.multiplayer_peer = OfflineMultiplayerPeer.new()
	_reset()
	session_failed.emit("Could not connect. Check the address, and that the host's firewall allows Godot.")


func _on_server_disconnected() -> void:
	multiplayer.multiplayer_peer = OfflineMultiplayerPeer.new()
	_reset()
	session_ended.emit("The host left the game.")


func _on_peer_disconnected(id: int) -> void:
	if multiplayer.is_server() and players.has(id):
		players.erase(id)
		_sync_players.rpc(players)


@rpc("any_peer", "reliable")
func _register(player_name: String, pref: String, opt := 0) -> void:
	if not multiplayer.is_server():
		return
	var id := multiplayer.get_remote_sender_id()
	if players.size() >= MAX_PLAYERS or not accepting:
		multiplayer.multiplayer_peer.disconnect_peer(id)
		return
	_add_player(id, player_name, pref, opt)


func _add_player(id: int, player_name: String, pref: String, opt := 0) -> void:
	var used := []
	var slots := []
	for p in players.values():
		used.append(p.char)
		slots.append(p.slot)
	var ch := pref
	if not (ch in CHARACTERS) or ch in used:
		for c in CHARACTERS:
			if not (c in used):
				ch = c
				break
	var slot := 0
	while slot in slots:
		slot += 1
	player_name = player_name.strip_edges().left(16)
	if player_name.is_empty():
		player_name = "Player %d" % (slot + 1)
	players[id] = {"name": player_name, "char": ch, "slot": slot, "opt": clampi(opt, 0, 2)}
	if online:
		_sync_players.rpc(players)
	else:
		players_changed.emit()


@rpc("authority", "call_local", "reliable")
func _sync_players(list: Dictionary) -> void:
	players = list
	players_changed.emit()


## Milestone 11: a player picks one of their face's three abilities before the
## match (in the village, Q). The host refuses while a match runs.
@rpc("any_peer", "call_local", "reliable")
func request_option(opt: int) -> void:
	if not is_host():
		return
	var id := multiplayer.get_remote_sender_id()
	if id == 0:
		id = 1
	if not accepting or not players.has(id):
		return
	players[id].opt = clampi(opt, 0, 2)
	if online:
		_sync_players.rpc(players)
	else:
		players_changed.emit()
