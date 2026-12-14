class_name Match
extends Node
## The core game loop (milestone 5), following docs/GAMEPLAY_RULES.md.
##
##   roles (secret) -> NIGHT -> dawn -> DAY (talk) -> VOTE -> result -> NIGHT ...
##
## - 1 ghost + the rest travelers (3–6 players). The ghost wears its own
##   traveler's face; at night it can transform (its body leaves the map).
## - Hold to catch: 2 s. The traveler can struggle free, a teammate can pull
##   them free. At most one completed catch per night; cooldown after a failed one.
## - Vote: hidden until everyone voted; skip allowed; no self-vote; plurality;
##   tie or skip = failed vote. A banished innocent's role is shown.
## - Ghost wins when ghosts >= travelers, or when the third vote fails.
##   Travelers win when they vote out the ghost.
## Everything is decided on the host. Clients only send requests.
##
## Milestone 7: every message is a Lang message (a key plus arguments), so each
## computer shows it in its own language; the story images play at the moments
## the storyboard gives (docs/story/cutscene_storyboard_v0.1.md, sequence 2).

signal changed                       # public state changed
signal toast(m: Variant)            # a private message for this player (a Lang message)
signal role_set(role: String)       # this computer got its secret role
signal story(seq: Array)            # story images to show on this computer

enum Phase { LOBBY, ROLES, NIGHT, DAY, VOTE, RESULT, END }
const PHASE_NAMES := ["Lobby", "Roles", "Night", "Day", "Vote", "Result", "Match over"]

const MIN_PLAYERS := 3
const HOLD_TIME := 2.0
const CATCH_RANGE := 90.0
const RESCUE_RANGE := 120.0
const CATCH_COOLDOWN := 8.0
const MAX_VOTES := 3

## Phase lengths in seconds (rules proposal: night 3–4 min, talk 90–120 s, vote 30 s).
## Test options: --night=SEC --talk=SEC --vote=SEC
var durations := {Phase.ROLES: 7.0, Phase.NIGHT: 180.0, Phase.DAY: 90.0, Phase.VOTE: 30.0, Phase.RESULT: 8.0}

# --- public state (the same on every computer) ---
var phase := Phase.LOBBY
var time_left := 0.0
var night_no := 0
var vote_no := 0
var alive := {}           # peer id -> bool (false = one of the lost)
var shown_roles := {}     # peer id -> "ghost"/"traveler": banished players, everyone at the end
var banished := {}        # peer id -> true: sent away by a vote (the rest of the lost were caught)
var hold := {}            # {"ghost", "target", "t", "struggle"} while a catch is in progress
var banner: Variant = ""  # big centre text for the current moment (a Lang message)
var winner := ""          # "" / "ghost" / "travelers"
var voted := {}           # peer id -> true once they've voted (not whom)
var last_votes := {}      # voter -> target id (0 = skip), shown after the vote
var last_banished := 0     # who this vote sent away (0 = no one)

# --- private ---
var my_role := ""         # this computer's role

# --- host only ---
var _roles := {}
var _votes := {}
var _catches_tonight := 0
var _cooldown := 0.0
var _caught_tonight: Array = []
var _push_t := 0.0
var village: Node          # set by village.gd (for player positions and teleports)
var abilities: Abilities   # set by village.gd (milestone 6)
var objectives: Objectives # set by village.gd (milestone 10)


func _ready() -> void:
	for a in OS.get_cmdline_user_args():
		for pair in [["--night=", Phase.NIGHT], ["--talk=", Phase.DAY], ["--vote=", Phase.VOTE]]:
			if a.begins_with(pair[0]):
				durations[pair[1]] = maxf(5.0, float(a.substr(pair[0].length())))
	Net.players_changed.connect(_on_players_changed)


func is_host() -> bool:
	return Net.is_host()


func running() -> bool:
	return phase != Phase.LOBBY and phase != Phase.END


func is_alive(id: int) -> bool:
	return alive.get(id, true)


func me() -> int:
	return multiplayer.get_unique_id()


## Whether a player may move right now.
func can_move(id: int) -> bool:
	if not is_alive(id):
		return false
	if phase == Phase.VOTE or phase == Phase.RESULT or phase == Phase.ROLES:
		return false
	if not hold.is_empty() and (hold.ghost == id or hold.target == id):
		return false
	if abilities and abilities.is_blinded(id):
		return false
	return true


func player_name(id: int) -> String:
	return Net.players.get(id, {}).get("name", "Player %d" % id)


func char_of(id: int) -> String:
	return Net.players.get(id, {}).get("char", "")


## A traveler's name, as a message argument (translated on each computer).
func face_name(id: int) -> String:
	return "#" + Net.CHARACTER_NAMES.get(char_of(id), "?")


func living() -> Array:
	var out := []
	for id in Net.players:
		if is_alive(id):
			out.append(id)
	return out


# --- host: starting and phases ------------------------------------------------------

## Returns "" or a Lang message saying why the match can't start.
func start_match() -> Variant:
	if not is_host():
		return "Only the host can start the match."
	if running():
		return "A match is already running."
	var ids: Array = Net.players.keys()
	if ids.size() < MIN_PLAYERS:
		return ["Need at least {0} players to start (now {1}).", MIN_PLAYERS, ids.size()]
	_roles.clear()
	randomize()      # the map is built from a fixed seed; roles must not be
	var ghost: int = ids.pick_random()
	print("MATCH roles: ghost is %s" % player_name(ghost))
	alive.clear()
	for id in ids:
		_roles[id] = "ghost" if id == ghost else "traveler"
		alive[id] = true
		_send_role(id, _roles[id])
	shown_roles.clear()
	banished.clear()
	last_votes.clear()
	hold = {}
	winner = ""
	night_no = 0
	vote_no = 0
	abilities.reset(ids)
	if objectives:
		objectives.reset()
	_set_phase(Phase.ROLES, "The van stops. Six strangers, one village. One of you is not who they seem.")
	village.gather_everyone()
	return ""


func _send_role(id: int, role: String) -> void:
	if id == me():
		_recv_role(role)
	else:
		_recv_role.rpc_id(id, role)


@rpc("authority", "reliable")
func _recv_role(role: String) -> void:
	my_role = role
	role_set.emit(role)
	changed.emit()


func _set_phase(p: Phase, text: Variant) -> void:
	print("MATCH %s: %s" % [PHASE_NAMES[p], Lang.english(text).replace("\n", " ")])
	phase = p
	time_left = durations.get(p, 0.0)
	banner = text
	_push()


func _process(delta: float) -> void:
	if not running():
		return
	time_left = maxf(0.0, time_left - delta)     # every computer counts down; the host re-syncs
	if not is_host():
		return
	_cooldown = maxf(0.0, _cooldown - delta)
	if not hold.is_empty():
		hold.t += delta
		if hold.t >= HOLD_TIME:
			_complete_catch()
			return
		_push_t += delta
		if _push_t > 0.1:
			_push_t = 0.0
			_push()
	if phase == Phase.VOTE and voted.size() >= living().size():
		time_left = 0.0
	if time_left <= 0.0:
		_next_phase()


func _next_phase() -> void:
	match phase:
		Phase.ROLES:
			_start_night()
		Phase.NIGHT:
			_dawn()
		Phase.DAY:
			_votes.clear()
			voted.clear()
			last_votes.clear()
			_set_phase(Phase.VOTE, ["Vote {0} of {1}. Who is not who they seem?", vote_no + 1, MAX_VOTES])
		Phase.VOTE:
			_resolve_vote()
		Phase.RESULT:
			if _check_win():
				return
			_start_night()


func _start_night() -> void:
	night_no += 1
	_catches_tonight = 0
	_caught_tonight.clear()
	_cooldown = 0.0
	hold = {}
	abilities.on_night()
	village.set_night.rpc(true)
	if objectives:
		objectives.on_night()
	# The dusk photo: in full on the first night, short on later ones.
	_story_to_all([_shot("MATCH_START", 5.0 if night_no == 1 else 2.5)])
	var dark: bool = objectives != null and objectives.dark_tonight
	_set_phase(Phase.NIGHT, ["Night {0}. The lanterns stay dark.", night_no] if dark else ["Night {0}. The lanterns flicker.", night_no])


func _dawn() -> void:
	hold = {}
	abilities.on_day()
	village.set_night.rpc(false)
	village.morning.rpc()               # everyone back to the Square, ghosts back in their faces
	var text: Variant = "Morning. Everyone is still here."
	if _caught_tonight.is_empty():
		_story_to_all([_shot("MATCH_MORNING_A", 5.0)])
	else:
		var names := ", ".join(_caught_tonight.map(player_name))
		text = ["Morning. {0} did not come back.", names]
		var seq := []
		for id in _caught_tonight:
			seq.append(_shot("MATCH_CAUGHT", 4.0, player_name(id), "", char_of(id)))
		seq.append(_shot("MATCH_MORNING_B", 4.0, names))
		_story_to_all(seq)
	var tasks: Variant = objectives.on_dawn() if objectives else ""
	if not (tasks is String and tasks.is_empty()):
		text = ["{0}\n{1}", _nested(text), tasks]
	_set_phase(Phase.DAY, text)
	_check_win()


func _resolve_vote() -> void:
	vote_no += 1
	last_banished = 0
	last_votes = _votes.duplicate()
	print("MATCH votes: %s" % str(_votes))
	var counts := {}
	for voter in _votes:
		counts[_votes[voter]] = counts.get(_votes[voter], 0) + 1
	var top := -1
	var top_n := 0
	var tie := false
	for target in counts:
		if counts[target] > top_n:
			top = target
			top_n = counts[target]
			tie = false
		elif counts[target] == top_n:
			tie = true
	var text: Variant
	if top_n == 0 or tie or top == 0:
		text = "No one is sent away (a tie). The vote failed." if tie else \
			("No one is sent away (skip). The vote failed." if top == 0 else "No one is sent away. The vote failed.")
	else:
		alive[top] = false
		banished[top] = true
		last_banished = top
		shown_roles[top] = _roles[top]
		if _roles[top] == "ghost":
			text = ["{0} is sent away... and the face slips. {0} was the ghost!", player_name(top)]
			winner = "travelers"
		else:
			text = ["{0} is sent away. {0} was not the ghost.", player_name(top)]
			# Shown after the votes have been on screen for a moment.
			_story_to_all([_shot("MATCH_BANISH", 5.0, player_name(top), "a traveler", char_of(top))], 3.5)
			_story_to([top], [_shot("LOST_VIEW", 4.0)], 3.5)
	if winner.is_empty() and vote_no >= MAX_VOTES:
		text = ["{0} That was the last vote.", _nested(text)]
	_set_phase(Phase.RESULT, text)


## Host: checks the win rules. Returns true if the match ended.
func _check_win() -> bool:
	if winner == "travelers":
		_end("travelers", ["{0}\n{1}", _nested(banner), "#TRAVELERS WIN: the road is open."])
		return true
	var ghosts := 0
	var travelers := 0
	for id in Net.players:
		if is_alive(id):
			if _roles.get(id, "traveler") == "ghost":
				ghosts += 1
			else:
				travelers += 1
	if ghosts == 0:
		_end("travelers", "The ghost is gone. TRAVELERS WIN.")
		return true
	if ghosts >= travelers:
		_end("ghost", "Too few travelers are left. THE GHOST WINS: the lanterns go out.")
		return true
	if phase == Phase.RESULT and vote_no >= MAX_VOTES:
		_end("ghost", "The third vote failed. THE GHOST WINS: the lanterns go out.")
		return true
	return false


func _end(who: String, text: Variant) -> void:
	winner = who
	hold = {}
	shown_roles = _roles.duplicate()
	village.set_night.rpc(false)
	village.morning.rpc()
	var ghost_face := ""
	for id in _roles:
		if _roles[id] == "ghost":
			ghost_face = char_of(id)
	if who == "travelers":
		_story_to_all([_shot("TRAVELERS_WIN_A", 5.0, "", "", ghost_face), _shot("TRAVELERS_WIN_B", 5.0)])
	else:
		_story_to_all([_shot("GHOST_WINS_A", 5.0), _shot("GHOST_WINS_B", 5.0)])
	_set_phase(Phase.END, ["{0}\n{1}", _nested(text), "#Host: press F5 to play again."])


func _on_players_changed() -> void:
	if not is_host() or not running():
		return
	for id in alive.keys():
		if not Net.players.has(id):
			alive.erase(id)
			if _roles.get(id, "") == "ghost":
				_end("travelers", "The ghost left the game. TRAVELERS WIN.")
				return
			if not hold.is_empty() and (hold.ghost == id or hold.target == id):
				hold = {}
	_push()
	if phase != Phase.ROLES:
		_check_win()


# --- catching -----------------------------------------------------------------------

## Ghost: asks the host to start a catch on `target`.
@rpc("any_peer", "call_local", "reliable")
func request_catch(target: int) -> void:
	if not is_host():
		return
	var ghost := _sender()
	var reason: Variant = _catch_problem(ghost, target)
	if not (reason is String and reason.is_empty()):
		_toast_to(ghost, reason)
		return
	abilities.on_catch_attempt(ghost, target)
	if objectives:
		objectives.add_trace(village.player_pos(ghost), "catch")
	if abilities.use_protection(target):       # May Thu's first-aid kit
		print("MATCH catch blocked by the kit: %s" % player_name(target))
		abilities._fx.rpc("ab_maythu_steady_hands_block", village.player_pos(target), target)
		_cooldown = CATCH_COOLDOWN
		_toast_to(ghost, ["Your grip slips off {0}. Something protected them.", player_name(target)])
		_toast_to(target, "Something grabbed at you and slipped off. The first-aid kit held!")
		return
	if objectives and objectives.use_lantern(target):     # milestone 10: a lantern breaks the grab
		print("MATCH catch blocked by a lantern: %s" % player_name(target))
		abilities._fx.rpc("int_lantern_off", village.player_pos(target), target)
		_cooldown = CATCH_COOLDOWN
		_toast_to(ghost, ["A lantern flares in {0}'s hands. Your grip breaks.", player_name(target)])
		_toast_to(target, "Something grabbed you. Your lantern flared and broke its grip! (The lantern is used up.)")
		return
	hold = {"ghost": ghost, "target": target, "t": 0.0, "struggle": 0.0}
	print("MATCH catch started: %s grabs %s" % [player_name(ghost), player_name(target)])
	_toast_to(target, "Something has hold of you! Mash SPACE to struggle!")
	_push()


func _catch_problem(ghost: int, target: int) -> Variant:
	if phase != Phase.NIGHT:
		return "You can only catch at night."
	if _roles.get(ghost, "") != "ghost" or not is_alive(ghost):
		return "Only the ghost can catch."
	if not village.is_ghost_form(ghost):
		return "Transform first (T)."
	if _catches_tonight >= 1:
		return "You have already taken someone tonight."
	if _cooldown > 0.0:
		return ["Wait {0} s before grabbing again.", ceili(_cooldown)]
	if abilities.is_blinded(ghost):
		return "You can't see. Wait a moment."
	if not hold.is_empty():
		return "Already holding someone."
	if not is_alive(target) or _roles.get(target, "") != "traveler":
		return "No traveler there."
	if village.player_pos(ghost).distance_to(village.player_pos(target)) > CATCH_RANGE:
		return "Too far away."
	return ""


## Held traveler: one struggle press. Gets easier the longer the hold lasts.
@rpc("any_peer", "call_local", "reliable")
func struggle() -> void:
	if not is_host() or hold.is_empty() or _sender() != hold.target:
		return
	# About 9–10 presses a second breaks free near the end of the 2 s hold;
	# slower mashing needs a teammate. A little luck in each press.
	# Shaken travelers struggle weaker.
	hold.struggle += (0.025 + 0.03 * hold.t) * randf_range(0.6, 1.4) * abilities.struggle_factor(hold.target)
	if hold.struggle >= 1.0:
		_break_hold(["{0} broke free!", player_name(hold.target)])


## Nearby traveler: pull the held traveler free.
@rpc("any_peer", "call_local", "reliable")
func rescue() -> void:
	if not is_host() or hold.is_empty():
		return
	var who := _sender()
	if who == hold.target or who == hold.ghost or not is_alive(who):
		return
	if village.player_pos(who).distance_to(village.player_pos(hold.target)) > RESCUE_RANGE:
		return
	if not abilities.rescue_allowed(who):     # shaken: press twice
		return
	_break_hold(["{0} pulled {1} free!", player_name(who), player_name(hold.target)])


func _break_hold(text: Variant) -> void:
	print("MATCH catch broken: " + Lang.english(text))
	for id in [hold.ghost, hold.target]:
		_toast_to(id, text)
	var target: int = hold.target
	hold = {}
	_cooldown = CATCH_COOLDOWN
	abilities.on_hold_broken(target)
	_push()


func _complete_catch() -> void:
	var target: int = hold.target
	var ghost: int = hold.ghost
	hold = {}
	alive[target] = false
	_catches_tonight += 1
	_caught_tonight.append(target)
	print("MATCH caught: %s" % player_name(target))
	_toast_to(target, "You were taken by the night. You are one of the lost now: watch, and talk with the other lost.")
	_toast_to(ghost, ["You took {0}. No more catches tonight.", player_name(target)])
	# The caught player sees it at once; everyone else at dawn.
	_story_to([target], [_shot("MATCH_CAUGHT", 4.0, player_name(target), "", char_of(target)), _shot("LOST_VIEW", 4.0)])
	abilities.on_caught(target, ghost)
	_push()
	_check_win()


# --- voting ---------------------------------------------------------------------------

## target 0 = skip.
@rpc("any_peer", "call_local", "reliable")
func cast_vote(target: int) -> void:
	if not is_host() or phase != Phase.VOTE:
		return
	var voter := _sender()
	if not is_alive(voter) or voter == target:
		return
	if target != 0 and not is_alive(target):
		return
	_votes[voter] = target
	voted[voter] = true
	_push()


# --- story images -----------------------------------------------------------------------

## One story image: storyboard id, seconds, {NAME}, {ROLE}, and the face whose
## vote portrait is printed into the image (MATCH_BANISH, MATCH_CAUGHT).
func _shot(id: String, secs: float, name := "", role := "", portrait := "") -> Dictionary:
	return {"id": id, "secs": secs, "name": name, "role": role, "portrait": portrait}


func _story_to_all(seq: Array, delay := 0.0) -> void:
	_story_to(Net.players.keys(), seq, delay)


func _story_to(ids: Array, seq: Array, delay := 0.0) -> void:
	if "--no-story" in OS.get_cmdline_user_args():
		return
	if delay > 0.0:
		get_tree().create_timer(delay).timeout.connect(_story_to.bind(ids, seq))
		return
	for id in ids:
		if id == me():
			story.emit(seq)
		elif Net.players.has(id):
			_recv_story.rpc_id(id, seq)


@rpc("authority", "reliable")
func _recv_story(seq: Array) -> void:
	story.emit(seq)


# --- sync ---------------------------------------------------------------------------

func _sender() -> int:
	var id := multiplayer.get_remote_sender_id()
	return id if id != 0 else me()


## A private message (a Lang message) for one player.
func _toast_to(id: int, text: Variant) -> void:
	if "--log-toasts" in OS.get_cmdline_user_args():     # testing only: shows secrets
		print("MATCH toast to %s: %s" % [player_name(id), Lang.english(text)])
	if id == me():
		toast.emit(text)
	elif Net.players.has(id):
		_recv_toast.rpc_id(id, text)


@rpc("authority", "reliable")
func _recv_toast(text: Variant) -> void:
	toast.emit(text)


func _state() -> Dictionary:
	return {
		"phase": phase, "time_left": time_left, "night_no": night_no, "vote_no": vote_no,
		"alive": alive, "shown_roles": shown_roles, "banished": banished, "hold": hold,
		"banner": banner, "winner": winner, "voted": voted, "last_votes": last_votes, "last_banished": last_banished,
	}


func _push() -> void:
	if Net.online:
		_recv_state.rpc(_state())
	else:
		_recv_state(_state())


@rpc("authority", "call_local", "reliable")
func _recv_state(s: Dictionary) -> void:
	phase = s.phase
	time_left = s.time_left
	night_no = s.night_no
	vote_no = s.vote_no
	alive = s.alive
	shown_roles = s.shown_roles
	banished = s.banished
	hold = s.hold
	banner = s.banner
	winner = s.winner
	voted = s.voted
	last_votes = s.last_votes
	last_banished = s.last_banished
	changed.emit()


## Late joiners (between matches) get the current state.
func send_state_to(id: int) -> void:
	if is_host() and Net.online and id != me():
		_recv_state.rpc_id(id, _state())


## A message used as an argument of another one: plain keys get the "#" mark.
static func _nested(m: Variant) -> Variant:
	return "#" + m if m is String else m
