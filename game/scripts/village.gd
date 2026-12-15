extends Node2D
## Milestone 3: the full village map, one compact map with all 8 locations,
## laid out like the paper prototype map (playtest/paper_prototype_kit_v0.1.html).
##
##   1 Village Entrance   2 Tea Shop      3 Village Square (start)   4 Record Office
##   5 Old Building       6 The Well      7 River Path (dark)        8 Forest Edge (dark)
##
## Connections (same as the paper map): 1-2 1-8 2-3 3-4 3-5 3-6 4-8 5-7 6-7 7-8.
## Houses, fences, bamboo and tree lines (each with a continuous collision line)
## keep the walkable routes to exactly these connections.
## Run with "-- --checkmap" to verify that automatically.
##
## Controls: WASD/arrows/stick move, Shift run, N day/night, L light,
## M whole-map view, F11 fullscreen. Test options: --autowalk --day --checkmap --overview

const T := 64
const MAP := Vector2i(56, 60)
const SPAWN := Vector2(28, 31)          # tiles: the Square
## Open ground near each location, for the --at=N test option.
const START_SPOTS := {
	1: Vector2(28, 8), 2: Vector2(11, 23), 3: Vector2(28, 31), 4: Vector2(45, 31.5),
	5: Vector2(34, 48), 6: Vector2(12, 43.5), 7: Vector2(28, 53), 8: Vector2(44, 11.5),
}

const LOCATIONS := {
	1: {"name": "Village Entrance", "centre": Vector2(28, 6), "dark": false},
	2: {"name": "Tea Shop", "centre": Vector2(11, 18), "dark": false},
	3: {"name": "Village Square", "centre": Vector2(28, 30), "dark": false},
	4: {"name": "Record Office", "centre": Vector2(45, 28), "dark": false},
	5: {"name": "Old Building", "centre": Vector2(37, 43), "dark": false},
	6: {"name": "The Well", "centre": Vector2(12, 41), "dark": false},
	7: {"name": "River Path", "centre": Vector2(28, 53), "dark": true},
	8: {"name": "Forest Edge", "centre": Vector2(46, 11), "dark": true},
}
const CONNECTIONS := [[1, 2], [1, 8], [2, 3], [3, 4], [3, 5], [3, 6], [4, 8], [5, 7], [6, 7], [7, 8]]

# Corner terrain types.
enum { WATER, BANK, GRASS, PATH }

## Paths as tile-space polylines: [width (corner radius), points...]
const PATHS := [
	[1.7, [28, 0], [28, 8]],                         # the old road (closed to the north)
	[1.3, [27, 8], [18.5, 13], [16.5, 21.5]],        # 1-2
	[1.1, [30, 7.5], [38, 9], [44, 11.5]],           # 1-8
	[1.3, [11, 22.5], [16, 24.5], [23, 28]],         # 2-3
	[1.3, [33, 30.5], [48, 30.5]],                   # 3-4
	[1.3, [24, 33], [17, 37], [13, 40]],             # 3-6
	[1.2, [30, 34], [30.5, 47.5], [38, 47.8]],       # 3-5
	[1.0, [48, 30.5], [48.2, 24], [46.5, 16], [45, 12]],  # 4-8
	[1.2, [37, 47.8], [37, 52]],                     # 5-7
	[1.2, [12, 43], [14, 48], [16, 52]],             # 6-7
	[0.9, [46, 12], [52, 18], [52.2, 44], [50, 51]], # 8-7 forest trail
]
## Open yards (tile-space ellipses: cx, cy, rx, ry).
const YARDS := [
	[28, 30, 6.5, 4.8],   # the Square
	[28, 7.5, 4.0, 2.0],  # entrance
	[11, 23, 4.2, 1.6],   # tea shop front
	[12, 41.5, 3.6, 2.6], # well
	[45, 31.2, 3.2, 1.2], # record office front
]

## Barriers between locations that are NOT connected: [dressing, points...]
const BARRIERS := [
	["houses", [18.5, 17.2], [40.5, 17.2]],          # 1 | 3: row of houses north of the Square
	["trees", [40.5, 17.2], [40.5, 23.5]],           # 3 | 8
	["houses", [0, 31.2], [21.6, 31.2]],             # 2 | 6: houses west of the Square
	["bamboo", [24.6, 34.4], [24.6, 50.6]],          # 6 | 5 (and 3 | 7)
	["wall", [32.5, 36.2], [49.5, 36.2]],            # 4 | 5
	["trees", [49.5, 20], [49.5, 49.6]],             # 5 | 8 and 4 | 8 trail side
	["rocks", [22, 1.2], [34, 1.2]],                 # the closed road
]

var night := true
var player: Player
var world: Node2D
var interiors: Interiors          # milestone 12
var _area := "?"                 # the room the camera is in ("" = outside)
var _door_t := 0.0
var tops: Node2D
var ambient: CanvasModulate
var ground: TileMapLayer
var corners := PackedByteArray()
var fades: Array = []
var lamp_lights: Array[PointLight2D] = []
var fogs: Array[Sprite2D] = []
var placed: Array[Vector2] = []        # ground points of placed props (px)
var hud: Label
var cam: Camera2D
var overview_cam: Camera2D
var labels: Node2D
var current_loc := 0
var spawner: MultiplayerSpawner
var menu: LobbyMenu
var player_list: Label
var match_node: Match
var match_ui: MatchUI
var chat: Chat
var vote_screen: VoteScreen
var story: StoryPlayer
var credits: CreditsScreen
var abilities: Abilities
var objectives: Objectives
var sound_director: SoundDirector
## Milestone 8 vision mask: who the local player can see right now (Player -> bool).
var _see := {}
var _vis_t := 0.0
## Beyond your own light you still see a lit traveler (torch on) or anyone
## under a lantern, up to this far, if nothing blocks the line of sight.
const SEE_FAR := 1100.0
var _spectate_i := 0
var _transform_t := -1.0       # >= 0 while the ghost is transforming
const TRANSFORM_TIME := 2.0
var _fog_t := 0.0


func _ready() -> void:
	Controls.setup()
	seed(11)
	var args := OS.get_cmdline_user_args()

	_build_corners()
	_build_ground()
	world = Node2D.new()
	world.name = "World"
	world.y_sort_enabled = true
	add_child(world)
	tops = Node2D.new()
	tops.name = "RoofsAndCanopies"
	tops.z_index = 50
	add_child(tops)

	_build_edges()
	_place_buildings()
	var inside_root := Node2D.new()      # milestone 12: the rooms east of the map
	inside_root.name = "Interiors"
	add_child(inside_root)
	interiors = Interiors.new()
	interiors.build(self, inside_root, world)
	_build_barriers()
	_place_dressing()
	_place_fog()
	_build_labels()

	spawner = MultiplayerSpawner.new()
	spawner.name = "PlayerSpawner"
	add_child(spawner)
	spawner.spawn_path = spawner.get_path_to(world)
	spawner.spawn_function = _spawn_player

	cam = Camera2D.new()
	cam.position = SPAWN * T
	cam.limit_right = MAP.x * T
	cam.limit_bottom = MAP.y * T
	cam.limit_left = 0
	cam.limit_top = 0
	cam.position_smoothing_enabled = true
	cam.position_smoothing_speed = 6.0
	add_child(cam)
	overview_cam = Camera2D.new()
	overview_cam.position = Vector2(MAP) * T / 2.0
	overview_cam.zoom = Vector2.ONE * 0.18
	add_child(overview_cam)

	ambient = CanvasModulate.new()
	add_child(ambient)
	_build_hud()
	night = not ("--day" in args)
	_apply_time()
	cam.make_current()

	menu = LobbyMenu.new()
	add_child(menu)
	match_node = Match.new()
	match_node.name = "Match"
	match_node.village = self
	add_child(match_node)
	abilities = Abilities.new()
	abilities.name = "Abilities"
	abilities.m = match_node
	abilities.village = self
	match_node.abilities = abilities
	add_child(abilities)
	objectives = Objectives.new()
	objectives.name = "Objectives"
	objectives.m = match_node
	objectives.village = self
	objectives.abilities = abilities
	match_node.objectives = objectives
	add_child(objectives)
	match_node.role_set.connect(_on_role_set)
	match_ui = MatchUI.new()
	match_ui.setup(match_node, abilities)
	add_child(match_ui)
	chat = Chat.new()
	chat.name = "Chat"
	chat.setup(match_node)
	add_child(chat)
	chat.said.connect(_show_bubble)
	vote_screen = VoteScreen.new()
	vote_screen.setup(match_node)
	add_child(vote_screen)
	story = StoryPlayer.new()
	add_child(story)
	match_node.story.connect(story.play)
	menu.story_requested.connect(story.play_intro)
	credits = CreditsScreen.new()
	add_child(credits)
	menu.credits_requested.connect(credits.play)
	menu.licences_requested.connect(credits.open_licences)
	if "--credits" in args:          # screenshots and tests
		credits.play.call_deferred()
	Player.surface_at = surface_at
	sound_director = SoundDirector.new()
	sound_director.name = "SoundDirector"
	add_child(sound_director)
	sound_director.setup(self)
	Lang.changed.connect(_on_language)
	match_node.changed.connect(_on_match_changed)
	Net.players_changed.connect(_on_players_changed)
	Net.session_started.connect(_on_session_started)
	Net.session_failed.connect(menu.show_status)
	Net.session_ended.connect(_on_session_ended)

	if "--overview" in args:
		_set_overview(true)
	if "--checkmap" in args:
		menu.visible = false
		_check_map()
		return
	_start_from_args(args)
	# The intro plays once, on the first launch (Story in the menu replays it).
	var session_args := Array(args).any(func(a): return a == "--host" or a == "--solo" or a.begins_with("--join=") or a.begins_with("--at=") or a.begins_with("--room="))
	if "--intro" in args or (Lang.first_launch and not session_args and DisplayServer.get_name() != "headless"):
		story.play_intro()
		story.finished.connect(Lang.mark_intro_seen, CONNECT_ONE_SHOT)


func _on_language() -> void:
	_update_hud()
	_update_player_list()
	for l in labels.get_children():
		l.text = "%d · %s" % [l.get_meta("id"), tr(LOCATIONS[l.get_meta("id")].name)]


## Command-line start, for testing several copies on one computer:
##   --host [--bind=127.0.0.1]   --join=ADDRESS   --solo
##   --name=NAME   --char=htet|may_thu|zaw|su_lae|daw_khin_mya|kaung   --ability=1|2|3
## --at=N, --autowalk and --day without --host/--join start a solo session.
func _start_from_args(args: PackedStringArray) -> void:
	var bind := "*"
	var join := ""
	if "--bot" in args:
		Net.my_opt = RandomNumberGenerator.new().randi() % 3       # (own generator: the map seeds the global one) test bots try every ability (unless --ability=N)
	for a in args:
		if a.begins_with("--name="):
			Net.my_name = a.substr(7)
		elif a.begins_with("--char="):
			Net.my_char = a.substr(7)
		elif a.begins_with("--ability="):        # milestone 11: 1, 2 or 3
			Net.my_opt = clampi(a.substr(10).to_int() - 1, 0, 2)
		elif a.begins_with("--bind="):
			bind = a.substr(7)
		elif a.begins_with("--join="):
			join = a.substr(7)
	if "--host" in args:
		Net.host(Net.PORT, bind)
	elif not join.is_empty():
		Net.join(join)
	elif "--solo" in args or "--autowalk" in args or "--day" in args or Array(args).any(func(a): return a.begins_with("--at=") or a.begins_with("--room=")):
		Net.start_solo()


# --- players --------------------------------------------------------------------

## The host (or solo game) spawns one traveler per player; the spawner copies
## them to every client, including players who join later.
func _on_players_changed() -> void:
	_update_player_list()
	if not Net.is_host():
		return
	for id in Net.players:
		if not world.has_node("P%d" % id):
			var info: Dictionary = Net.players[id]
			spawner.spawn({"id": id, "char": info.char, "name": info.name, "pos": _spawn_pos(info.slot)})
			if Net.online and id != 1:
				set_night.rpc_id(id, night)
				match_node.send_state_to(id)
				abilities.send_state_to(id)
				objectives.send_state_to(id)
	for p in _players():
		if not Net.players.has(p.get_multiplayer_authority()):
			p.queue_free()


func _spawn_pos(slot: int) -> Vector2:
	if Net.solo:
		for a in OS.get_cmdline_user_args():
			if a.begins_with("--at=") and START_SPOTS.has(int(a.substr(5))):
				return START_SPOTS[int(a.substr(5))] * T
			if a.begins_with("--room=") and Interiors.AREAS.has(a.substr(7)):     # milestone 12 (tests)
				var r: Rect2 = Interiors.AREAS[a.substr(7)].rect
				return (r.position + Vector2(r.size.x * 0.5, r.size.y - 1.2)) * T
	return (SPAWN + Vector2.from_angle(slot * TAU / 6.0 - PI / 2.0) * 2.6) * T


## Runs on every computer when a traveler is spawned.
func _spawn_player(data: Dictionary) -> Node:
	var p := Player.new()
	p.name = "P%d" % data.id
	p.char_id = data.char
	p.display_name = data.name if Net.online else ""
	p.position = data.pos
	p.sync_pos = data.pos
	p.night = night
	p.set_multiplayer_authority(data.id, true)   # the traveler and its Sync child
	p.ready.connect(_on_player_ready.bind(p), CONNECT_ONE_SHOT)
	return p


func _on_player_ready(p: Player) -> void:
	p.add_to_group("players")
	if p.is_local():
		player = p
		cam.position = p.position
		cam.reset_smoothing()
		current_loc = 0
	_update_player_list()


func _players() -> Array:
	return get_tree().get_nodes_in_group("players")


func _on_session_started() -> void:
	menu.on_session_started()
	_update_player_list()


func _on_session_ended(reason: String) -> void:
	player = null
	for p in _players():
		p.queue_free()
	menu.on_session_ended(reason)
	_update_player_list()


func _update_player_list() -> void:
	if player_list == null:
		return
	if not (Net.online or Net.solo):
		player_list.get_parent().visible = false
		return
	player_list.get_parent().visible = Net.online
	var lines := [Lang.msg(["Players {0} / {1}   ({2})", Net.players.size(), Net.MAX_PLAYERS,
		"#you are the host" if Net.is_host() else "#connected"])]
	var ids := Net.players.keys()
	ids.sort()
	for id in ids:
		var info: Dictionary = Net.players[id]
		lines.append("%s%s  ·  %s%s" % ["▶ " if id == multiplayer.get_unique_id() else "   ",
			info.name, Lang.face(info.char), _condition(id)])
	player_list.text = "\n".join(lines)


## May Thu's passive (Triage awareness): conditions in the player list.
## Only on May Thu's computer, and only during a match.
var _list_key := ""
func _condition(id: int) -> String:
	var m := match_node
	if m == null or not m.running() or abilities.char_of(multiplayer.get_unique_id()) != "may_thu" \
			or not m.is_alive(multiplayer.get_unique_id()):
		return ""
	if not m.is_alive(id):
		return "   [%s]" % tr("lost")
	if not m.hold.is_empty() and m.hold.target == id:
		return "   [%s]" % tr("BEING TAKEN")
	if abilities.is_shaken(id):
		return "   [%s]" % tr("shaken")
	return "   [%s]" % tr("ok")


# --- input / time --------------------------------------------------------------

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_released("interact") and objectives and objectives.is_working(multiplayer.get_unique_id()):
		objectives.set_work.rpc_id(1, false)
	if event.is_action_pressed("screenshot"):
		_screenshot()
		return
	if chat and chat.is_typing():
		return
	if _match_input(event):
		return
	if event.is_action_pressed("toggle_time"):
		if match_node.running():
			_flash("Day and night follow the match now.")
		elif not Net.is_host():
			_flash("Only the host can change day and night.")
		elif Net.online:
			set_night.rpc(not night)
		else:
			set_night(not night)
	elif event.is_action_pressed("toggle_light"):
		if player:
			player.toggle_light()
	elif event.is_action_pressed("toggle_map"):
		_set_overview(not overview_cam.is_current())
	elif event.is_action_pressed("fullscreen"):
		Controls.toggle_fullscreen()


## The host decides day and night for everyone.
@rpc("authority", "call_local", "reliable")
func set_night(value: bool) -> void:
	night = value
	_apply_time()


## Milestone 10: when too few objectives were done, the village lanterns stay
## dark for a night (the host decides).
@rpc("authority", "call_local", "reliable")
func set_lamps(on: bool) -> void:
	for l in lamp_lights:
		l.enabled = on and night


## Milestone 11 (Su Lae's Restore): one lamp, by its index in lamp_lights
## (each lamp is a pair of lights, so the index is even).
@rpc("authority", "call_local", "reliable")
func set_lamp(i: int, on: bool) -> void:
	for k in [i, i + 1]:
		if k >= 0 and k < lamp_lights.size():
			lamp_lights[k].enabled = on and night


## The nearest lamp within `max_d` of `pos`, or -1.
func nearest_lamp(pos: Vector2, max_d: float) -> int:
	var best := -1
	for i in range(0, lamp_lights.size(), 2):
		var d := lamp_lights[i].global_position.distance_to(pos)
		if d <= max_d:
			max_d = d
			best = i
	return best


## Milestone 11 (Kaung's Vault): open ground a traveler can stand on, inside the map.
func open_ground(pos: Vector2) -> bool:
	var outside := pos.x < 2 * T or pos.y < 2 * T or pos.x > (MAP.x - 2) * T or pos.y > (MAP.y - 2) * T
	if outside and Interiors.area_at(pos).is_empty():
		return false
	var q := PhysicsShapeQueryParameters2D.new()
	var circle := CircleShape2D.new()
	circle.radius = 16.0
	q.shape = circle
	q.collision_mask = 1
	q.transform = Transform2D(0, pos)
	return get_world_2d().direct_space_state.intersect_shape(q, 1).is_empty()


## Milestone 11 (Zaw's Shortcut): a chalk mark on the ground for `life` seconds.
func show_mark(pos: Vector2, life: float) -> void:
	var mark := Polygon2D.new()
	mark.polygon = PackedVector2Array([Vector2(-7, -2), Vector2(0, -6), Vector2(7, -2), Vector2(0, 2)])
	mark.color = Color(0.92, 0.95, 1.0, 0.8)
	mark.position = pos
	mark.z_index = -1
	var mat := CanvasItemMaterial.new()
	mat.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED   # chalk catches what little light there is
	mark.material = mat
	world.add_child(mark)
	var tw := mark.create_tween()
	tw.tween_interval(life - 3.0)
	tw.tween_property(mark, "modulate:a", 0.0, 3.0)
	tw.tween_callback(mark.queue_free)


## Milestone 11 (Su Lae's Jam): a small blinking jammer for `seconds`.
func show_jammer(pos: Vector2, seconds: float) -> void:
	var fx := Node2D.new()
	fx.position = pos
	world.add_child(fx)
	var dot := ColorRect.new()
	dot.size = Vector2(6, 6)
	dot.position = Vector2(-3, -10)
	dot.color = Color(1.0, 0.25, 0.15)
	var mat := CanvasItemMaterial.new()
	mat.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
	dot.material = mat
	fx.add_child(dot)
	var ls := Lighting.add_light(fx, Vector2(0, -8), 0.35, 0.8, Color(1.0, 0.3, 0.2))
	var tw := fx.create_tween().set_loops(int(seconds / 0.8))
	tw.tween_property(dot, "modulate:a", 0.2, 0.4)
	tw.parallel().tween_property(ls[0], "energy", 0.1, 0.4)
	tw.tween_property(dot, "modulate:a", 1.0, 0.4)
	tw.parallel().tween_property(ls[0], "energy", 0.8, 0.4)
	get_tree().create_timer(seconds).timeout.connect(fx.queue_free)


func _flash(text: String) -> void:
	hud.text = tr(text)
	get_tree().create_timer(2.0).timeout.connect(_update_hud)


func _set_overview(on: bool) -> void:
	if on:
		overview_cam.make_current()
	else:
		cam.make_current()
	labels.visible = on


func _apply_time() -> void:
	ambient.color = Lighting.NIGHT_AMBIENT if night else Lighting.DAY_AMBIENT
	for p in _players():
		p.set_night(night)
	for l in lamp_lights:
		l.enabled = night
	for f in fogs:
		f.visible = night
	_update_hud()


func _update_hud() -> void:
	var loc: Dictionary = LOCATIONS.get(current_loc, {"name": "-", "dark": false})
	var running := match_node != null and match_node.running()
	hud.text = "%d · %s%s" % [current_loc, tr(loc.name), "  (%s)" % tr("dark") if loc.dark else ""] \
		+ ("" if running else "   ·   %s" % tr("night" if night else "day")) \
		+ "\n" + tr("WASD move · Shift run · L light · M map · Esc menu") \
		+ ("" if running or not Net.is_host() else " · " + tr("N day/night")) \
		+ _route_sense()


## Zaw's passive (Route sense): which way the connected locations are, from
## where he stands. Most useful in the dark zones and the fog.
var _route_text := ""
func _route_sense() -> String:
	if player == null or not is_instance_valid(player) or player.char_id != "zaw" or player.ghost_form:
		return ""
	var arrows := ["→", "↘", "↓", "↙", "←", "↖", "↑", "↗"]
	var parts := []
	for c in CONNECTIONS:
		if current_loc in c:
			var other: int = c[1] if c[0] == current_loc else c[0]
			var off: Vector2 = LOCATIONS[other].centre * T - player.position
			parts.append("%s %s" % [arrows[wrapi(roundi(off.angle() / (PI / 4.0)), 0, 8)], tr(LOCATIONS[other].name)])
	return "" if parts.is_empty() else "\n%s:  %s" % [tr("Route sense"), "   ".join(parts)]


## Milestone 12: walking through a doorway (your own traveler) takes you to the
## other side. Everyone hears the door at both ends.
func _check_door(delta: float) -> void:
	_door_t = maxf(0.0, _door_t - delta)
	if _door_t > 0.0 or player.frozen:
		return
	var d := interiors.portal_at(player.position, player.wish)
	if d.is_empty():
		return
	_door_t = 0.8
	var from := player.position
	player.position = d.to
	player.sync_pos = d.to
	cam.position = d.to
	_fit_camera(d.to)
	cam.reset_smoothing()
	door_sound.rpc(from, d.to, d.sound)


@rpc("any_peer", "call_local", "unreliable")
func door_sound(a: Vector2, b: Vector2, sound: String) -> void:
	for p in [a, b]:
		Sound.at(sound, p, -4.0, 600.0)


## The camera stays inside the map outside, and frames the room inside one.
func _fit_camera(pos: Vector2) -> void:
	var area := Interiors.area_at(pos)
	if area == _area:
		return
	_area = area
	var r := Rect2(Vector2.ZERO, Vector2(MAP) * T)
	if not area.is_empty():
		r = Interiors.area_rect_px(area)
		var view := get_viewport_rect().size / cam.zoom
		r = r.grow_individual(maxf(0.0, (view.x - r.size.x) / 2.0), maxf(0.0, (view.y - r.size.y) / 2.0),
			maxf(0.0, (view.x - r.size.x) / 2.0), maxf(0.0, (view.y - r.size.y) / 2.0))
	cam.limit_left = int(r.position.x)
	cam.limit_top = int(r.position.y)
	cam.limit_right = int(r.end.x)
	cam.limit_bottom = int(r.end.y)


func location_name(pos: Vector2) -> String:
	return LOCATIONS.get(zone_at(pos), {"name": "?"}).name


func _process(delta: float) -> void:
	_fog_t += delta
	for i in fogs.size():
		var fog := fogs[i]
		fog.position.x += (sin(_fog_t * 0.2 + i) * 6.0 + 5.0) * delta
		if fog.position.x > MAP.x * T + 300:
			fog.position.x = -300
	_update_match_view(delta)
	_fade_vision(delta)
	if player == null or not is_instance_valid(player):
		player = null
		return
	_check_door(delta)
	cam.position = _camera_target()     # the local traveler, or the watched one when lost
	_fit_camera(cam.position)
	var p := player.global_position
	for f in fades:
		var target := 0.3 if (f.rect as Rect2).has_point(p) else 1.0
		var spr: Sprite2D = f.sprite
		spr.modulate.a = move_toward(spr.modulate.a, target, delta * 3.0)
	var loc := zone_at(p)
	if loc != current_loc:
		current_loc = loc
		_update_hud()
	# Dark zones shrink the hand light; a lantern (milestone 10) helps.
	player.light_radius = (0.85 if objectives.lantern_count(multiplayer.get_unique_id()) > 0 else 0.62) \
		if LOCATIONS[current_loc].dark else 1.0
	if abilities.is_bright(multiplayer.get_unique_id()):     # milestone 11: Su Lae's Restore
		player.light_radius *= 1.25
	var rs := _route_sense()
	if rs != _route_text:
		_route_text = rs
		_update_hud()


# --- locations -------------------------------------------------------------------

## Which of the 8 locations a world position (px) belongs to.
## The zone edges run along the barriers (see BARRIERS), so two zones only
## share an open edge where the paper map connects them.
func zone_at(pos: Vector2) -> int:
	var area := Interiors.area_at(pos)      # milestone 12: inside a building
	if not area.is_empty():
		return Interiors.zone_of(area)
	var t := pos / T
	if t.y >= 50.0:
		return 7                                  # River Path: the whole bank
	if t.x >= 49.5 and t.y >= 20.0:
		return 8                                  # the forest trail
	if t.y < 17.2:                                # north of the house row
		if t.x < 18.5:
			return 2
		return 1 if t.x < 37.0 else 8
	if t.x >= 40.5 and t.y < 20.0:
		return 8
	if t.y < 31.2 and t.x < 18.5:
		return 2
	if t.x < 24.6 and t.y >= 31.2:
		return 6                                  # west of the bamboo line
	if t.y >= 36.2:
		return 5                                  # south of the low wall
	if t.x >= 38.0:
		return 4
	return 3


# --- ground ------------------------------------------------------------------------

func _ci(cx: int, cy: int) -> int:
	return cy * (MAP.x + 1) + cx


func _corner(cx: int, cy: int) -> int:
	cx = clampi(cx, 0, MAP.x)
	cy = clampi(cy, 0, MAP.y)
	return corners[_ci(cx, cy)]


func _build_corners() -> void:
	corners.resize((MAP.x + 1) * (MAP.y + 1))
	for cy in MAP.y + 1:
		for cx in MAP.x + 1:
			var water_y: float = 56.0 + roundf(1.2 * sin(cx * 0.22))
			var bank_y: float = 51.0 + roundf(1.0 * sin(cx * 0.35 + 1.3))
			var c := GRASS
			if cy >= water_y:
				c = WATER
			elif cy >= bank_y:
				c = BANK
			elif _on_path(Vector2(cx, cy)):
				c = PATH
			corners[_ci(cx, cy)] = c
	# Only grass/path, grass/bank and bank/water transitions exist, so:
	# a path corner next to bank or water becomes grass, then a grass corner
	# next to water becomes bank.
	for pass_i in 2:
		var copy := corners.duplicate()
		for cy in MAP.y + 1:
			for cx in MAP.x + 1:
				var c := copy[_ci(cx, cy)]
				for dy in [-1, 0, 1]:
					for dx in [-1, 0, 1]:
						var n := copy[_ci(clampi(cx + dx, 0, MAP.x), clampi(cy + dy, 0, MAP.y))]
						if pass_i == 0 and c == PATH and n <= BANK:
							corners[_ci(cx, cy)] = GRASS
						elif pass_i == 1 and c == GRASS and n == WATER:
							corners[_ci(cx, cy)] = BANK


func _on_path(p: Vector2) -> bool:
	for y in YARDS:
		var d := Vector2((p.x - y[0]) / y[2], (p.y - y[1]) / y[3])
		if d.length() <= 1.0:
			return true
	for path in PATHS:
		var w: float = path[0]
		for i in range(1, path.size() - 1):
			var a := Vector2(path[i][0], path[i][1])
			var b := Vector2(path[i + 1][0], path[i + 1][1])
			if p.distance_to(Geometry2D.get_closest_point_to_segment(p, a, b)) <= w:
				return true
	return false


func _build_ground() -> void:
	var ts := TileSet.new()
	ts.tile_size = Vector2i(T, T)
	var base := "res://assets/tileset/"
	var plain := {}
	for kind in ["grass", "dirt_path", "riverbank_wet"]:
		plain[kind] = []
		for i in [1, 2, 3]:
			plain[kind].append(_add_source(ts, load("%sground/ground_%s_%d.png" % [base, kind, i]), 1))
	var water := TileSetAtlasSource.new()
	water.texture = load(base + "ground/ground_river_water_anim.png")
	water.texture_region_size = Vector2i(T, T)
	water.create_tile(Vector2i.ZERO)
	water.set_tile_animation_columns(Vector2i.ZERO, 4)
	water.set_tile_animation_frames_count(Vector2i.ZERO, 4)
	for f in 4:
		water.set_tile_animation_frame_duration(Vector2i.ZERO, f, 0.2)
	var water_id := ts.add_source(water)
	var t_path := _add_source(ts, load(base + "terrain/terrain_grass_over_path.png"), 16)
	var t_bank := _add_source(ts, load(base + "terrain/terrain_grass_over_bank.png"), 16)
	var t_water := _add_source(ts, load(base + "terrain/terrain_bank_over_water.png"), 16)

	ground = TileMapLayer.new()
	ground.name = "Ground"
	ground.tile_set = ts
	add_child(ground)

	var blocked := []   # water cells that block walking
	for y in MAP.y:
		for x in MAP.x:
			var cs := [_corner(x, y), _corner(x + 1, y), _corner(x, y + 1), _corner(x + 1, y + 1)]
			var cell := Vector2i(x, y)
			var lo: int = cs.min()
			var hi: int = cs.max()
			if lo == hi:
				match lo:
					GRASS: ground.set_cell(cell, plain.grass.pick_random(), Vector2i.ZERO)
					PATH: ground.set_cell(cell, plain.dirt_path.pick_random(), Vector2i.ZERO)
					BANK: ground.set_cell(cell, plain.riverbank_wet.pick_random(), Vector2i.ZERO)
					WATER:
						ground.set_cell(cell, water_id, Vector2i.ZERO)
						blocked.append(cell)
				continue
			# Mask of the upper terrain: TL1 TR2 BL4 BR8.
			var mask := 0
			for i in 4:
				if cs[i] == hi:
					mask |= 1 << i
			var src := t_path
			if hi == GRASS and lo == BANK:
				src = t_bank
			elif hi == BANK:
				src = t_water
				var bank_corners := 0
				for i in 4:
					if mask & (1 << i):
						bank_corners += 1
				if bank_corners < 2:
					blocked.append(cell)
			ground.set_cell(cell, src, Vector2i(mask, 0))
	_block_cells(blocked)


func _add_source(ts: TileSet, tex: Texture2D, frames: int) -> int:
	var src := TileSetAtlasSource.new()
	src.texture = tex
	src.texture_region_size = Vector2i(T, T)
	for i in frames:
		src.create_tile(Vector2i(i, 0))
	return ts.add_source(src)


## One collision rectangle per horizontal run of blocked cells.
func _block_cells(cells: Array) -> void:
	var body := StaticBody2D.new()
	body.name = "Water"
	add_child(body)
	var set := {}
	for c in cells:
		set[c] = true
	for y in MAP.y:
		var x := 0
		while x < MAP.x:
			if set.has(Vector2i(x, y)):
				var x0 := x
				while x < MAP.x and set.has(Vector2i(x, y)):
					x += 1
				_add_rect(body, Rect2(x0 * T, y * T, (x - x0) * T, T))
			else:
				x += 1


func _add_rect(body: Node, r: Rect2, rot := 0.0) -> void:
	var cs := CollisionShape2D.new()
	var shape := RectangleShape2D.new()
	shape.size = r.size
	cs.shape = shape
	cs.position = r.get_center()
	cs.rotation = rot
	body.add_child(cs)


func _build_edges() -> void:
	var edges := StaticBody2D.new()
	edges.name = "MapEdges"
	add_child(edges)
	var w := MAP.x * T
	var h := MAP.y * T
	for r in [Rect2(-64, -64, w + 128, 64), Rect2(-64, h, w + 128, 64),
			Rect2(-64, 0, 64, h), Rect2(w, 0, 64, h)]:
		_add_rect(edges, r)


# --- props -------------------------------------------------------------------------

func _put(kind: String, tile_pos: Vector2) -> Dictionary:
	if not Props.SPECS.has(kind):
		return {}
	var r := Props.build(kind, tile_pos * T, world, tops)
	placed.append(tile_pos * T)
	if r.top != null and r.fade_rect != null:
		fades.append({"sprite": r.top, "rect": r.fade_rect})
	if r.lamp_pos != null:
		lamp_lights.append_array(Lighting.add_light(self, r.lamp_pos, 1.3, 1.1, Color(1.0, 0.78, 0.45)))
	return r


func _place_buildings() -> void:
	# 1 Village Entrance: the broken sign, the van (when its art exists).
	_put("sign", Vector2(24.5, 9.6))
	_put("van", Vector2(31.5, 7.2))
	_put("lantern_post", Vector2(25.5, 6.2))
	# 2 Tea Shop
	_put("teashop", Vector2(11, 21))
	_put("lantern_post", Vector2(16.2, 22.6))
	_put("house", Vector2(4, 15.5))
	# 3 Village Square: loudspeaker pole (when its art exists), lanterns, banyan.
	_put("loudspeaker_pole", Vector2(30.8, 28.0))
	_put("lantern_post", Vector2(23.8, 27.6))
	_put("lantern_post", Vector2(33.4, 33.6))
	_put("banyan", Vector2(36.5, 25.8))
	# 4 Record Office
	_put("record_office", Vector2(45, 30))
	_put("lantern_post", Vector2(42.4, 31.8))
	# 5 Old Building (no lantern: it should feel abandoned)
	_put("old_building", Vector2(37, 46))
	_put("old_building_stairs", Vector2(41.6, 46.2))
	# 6 The Well
	_put("well", Vector2(12, 41))
	_put("lantern_post", Vector2(14.8, 42.4))
	_put("house", Vector2(5, 46))
	# 7 River Path: a boat pulled up on the bank, palms.
	_put("boat", Vector2(21, 55.2))
	_put("toddy_palm", Vector2(6, 51.5))
	_put("toddy_palm", Vector2(44.5, 51.4))


func _build_barriers() -> void:
	for b in BARRIERS:
		var dress: String = b[0]
		var body := StaticBody2D.new()
		body.name = "Barrier_" + dress
		add_child(body)
		for i in range(1, b.size() - 1):
			var a := Vector2(b[i][0], b[i][1]) * T
			var c := Vector2(b[i + 1][0], b[i + 1][1]) * T
			var len := a.distance_to(c)
			_add_rect(body, Rect2((a + c) / 2.0 - Vector2(len + 24, 24) / 2.0, Vector2(len + 24, 24)),
				0.0)
			(body.get_child(body.get_child_count() - 1) as Node2D).rotation = (c - a).angle()
			_dress_line(dress, a, c)


func _dress_line(dress: String, a: Vector2, c: Vector2) -> void:
	var len := a.distance_to(c)
	match dress:
		"houses":
			# Stilt houses (448 px wide) with fences in the gaps.
			var x := 0.0
			var n := 0
			while x < len:
				var p := a.lerp(c, x / len)
				if n % 3 != 2 and x + 448 <= len + 32:
					_put("house", (p + (c - a).normalized() * 224) / T)
					x += 448
				else:
					for k in 3:
						if x < len:
							_put("fence" if k != 1 else "fence_broken",
								(a.lerp(c, (x + 32) / len)) / T)
							x += 64
				n += 1
		"wall":
			var x := 32.0
			while x < len:
				_put("low_wall" if randf() > 0.15 else "rock_large", a.lerp(c, x / len) / T)
				x += 64
		"bamboo":
			var x := 40.0
			while x < len:
				_put("bamboo" if randf() > 0.3 else "tree_small_1", a.lerp(c, x / len) / T)
				x += 96
		"trees":
			var x := 30.0
			while x < len:
				var kinds := ["tree_small_1", "tree_small_2", "bamboo", "toddy_palm"]
				_put(kinds.pick_random(), a.lerp(c, x / len) / T)
				x += 110
		"rocks":
			var x := 20.0
			while x < len:
				_put(["rock_large", "rock_large", "rock_4"].pick_random(), a.lerp(c, x / len) / T)
				x += 100


func _free_spot(t: Vector2, min_px: float) -> bool:
	for p in placed:
		if p.distance_to(t * T) < min_px:
			return false
	for dy in [-1, 0, 1, 2]:
		for dx in [-1, 0, 1]:
			if _corner(int(t.x) + dx, int(t.y) + dy) == PATH or _corner(int(t.x) + dx, int(t.y) + dy) == WATER:
				return false
	return true


func _scatter(kinds: Array, rect: Rect2, count: int, min_px: float) -> void:
	var tries := 0
	var n := 0
	while n < count and tries < count * 30:
		tries += 1
		var t := Vector2(randf_range(rect.position.x, rect.end.x), randf_range(rect.position.y, rect.end.y))
		if _free_spot(t, min_px):
			_put(kinds.pick_random(), t)
			n += 1


func _place_dressing() -> void:
	var trees := ["tree_small_1", "tree_small_2", "tree_small_1", "bamboo", "toddy_palm"]
	# 8 Forest Edge: dense trees (they block sight), plus both sides of the trail.
	_scatter(trees, Rect2(36, 1.5, 19, 15), 40, 120)
	_scatter(trees, Rect2(53.5, 19, 2, 30), 10, 110)
	# Village edges and gaps.
	_scatter(trees, Rect2(0.5, 1, 15, 10), 10, 160)
	_scatter(trees, Rect2(0.5, 32.5, 6, 16), 5, 160)
	_scatter(trees, Rect2(26, 36.5, 3.5, 12), 3, 150)
	_scatter(["rock_1", "rock_2", "rock_3", "rock_4"], Rect2(2, 2, 52, 46), 22, 140)
	# 7 River Path: reeds along the water's edge.
	_scatter(["reeds_1", "reeds_2", "reeds_3"], Rect2(1, 54.6, 54, 1.4), 26, 70)


func _place_fog() -> void:
	var small: Texture2D = load("res://assets/tileset/effects/fog_patch.png")
	var large: Texture2D = load("res://assets/tileset/effects/fog_patch_large.png")
	var areas := [[Rect2(0, 49, 56, 8), 14], [Rect2(36, 0, 20, 20), 9],
		[Rect2(49, 20, 7, 30), 5], [Rect2(0, 0, 56, 48), 8]]
	for a in areas:
		var r: Rect2 = a[0]
		for i in a[1]:
			var fog := Sprite2D.new()
			fog.texture = large if randf() < 0.4 else small
			fog.position = Vector2(randf_range(r.position.x, r.end.x), randf_range(r.position.y, r.end.y)) * T
			fog.modulate.a = randf_range(0.35, 0.65)
			fog.z_index = 40
			fog.light_mask = Lighting.PROP_LAYER
			add_child(fog)
			fogs.append(fog)


func _build_labels() -> void:
	labels = Node2D.new()
	labels.z_index = 100
	labels.visible = false
	add_child(labels)
	for id in LOCATIONS:
		var l := Label.new()
		l.set_meta("id", id)
		l.text = "%d · %s" % [id, tr(LOCATIONS[id].name)]
		l.add_theme_font_size_override("font_size", 110)
		l.add_theme_color_override("font_color", Color(1, 0.95, 0.8))
		l.add_theme_color_override("font_outline_color", Color(0.1, 0.07, 0.05))
		l.add_theme_constant_override("outline_size", 24)
		l.position = LOCATIONS[id].centre * T - Vector2(300, 60)
		labels.add_child(l)


func _build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var panel := PanelContainer.new()
	panel.position = Vector2(12, 12)
	var style := StyleBoxFlat.new()
	style.bg_color = Color(0.08, 0.06, 0.05, 0.7)
	style.set_corner_radius_all(6)
	style.set_content_margin_all(10)
	panel.add_theme_stylebox_override("panel", style)
	layer.add_child(panel)
	hud = Label.new()
	hud.add_theme_color_override("font_color", Color(0.95, 0.9, 0.8))
	hud.add_theme_font_size_override("font_size", 15)
	panel.add_child(hud)

	var list_panel := PanelContainer.new()
	list_panel.add_theme_stylebox_override("panel", style)
	list_panel.anchor_left = 1.0
	list_panel.anchor_right = 1.0
	list_panel.offset_left = -330
	list_panel.offset_right = -12
	list_panel.offset_top = 12
	list_panel.grow_horizontal = Control.GROW_DIRECTION_BEGIN
	list_panel.visible = false
	layer.add_child(list_panel)
	player_list = Label.new()
	player_list.add_theme_color_override("font_color", Color(0.95, 0.9, 0.8))
	player_list.add_theme_font_size_override("font_size", 14)
	list_panel.add_child(player_list)


# --- map check -----------------------------------------------------------------------

## Walks the map on a 32 px grid with a player-sized circle and reports which
## locations are directly connected on foot, compared with the paper map.
func _check_map() -> void:
	await get_tree().physics_frame
	await get_tree().physics_frame
	var space := get_world_2d().direct_space_state
	var q := PhysicsShapeQueryParameters2D.new()
	var circle := CircleShape2D.new()
	circle.radius = 14.0
	q.shape = circle
	q.collision_mask = 1          # the world only, not players
	var step := 32
	# Milestone 12: the grid also covers the interiors east of the map; doors link cells.
	var gw := int(Interiors.BLOCK.end.x * T / step)
	var gh := int(maxf(MAP.y, Interiors.BLOCK.end.y) * T / step)
	var walk := PackedByteArray()
	walk.resize(gw * gh)
	for gy in gh:
		for gx in gw:
			var cp := Vector2(gx * step + 16, gy * step + 16)
			var inside := (cp.x < MAP.x * T and cp.y < MAP.y * T) or not Interiors.area_at(cp).is_empty()
			q.transform = Transform2D(0, Vector2(gx * step + 16, gy * step + 16))
			q.motion = Vector2.ZERO
			walk[gy * gw + gx] = 1 if inside and space.intersect_shape(q, 1).is_empty() else 0

	var expected := {}
	for c in CONNECTIONS:
		expected["%d-%d" % [mini(c[0], c[1]), maxi(c[0], c[1])]] = true
	var found := {}
	var adj := {}   # cell index -> passable neighbour indices
	for gy in gh:
		for gx in gw:
			var i := gy * gw + gx
			if walk[i] == 0:
				continue
			for d in [Vector2i(1, 0), Vector2i(0, 1)]:
				var nx: int = gx + d.x
				var ny: int = gy + d.y
				if nx >= gw or ny >= gh or walk[ny * gw + nx] == 0:
					continue
				var a := Vector2(gx * step + 16, gy * step + 16)
				var b := Vector2(nx * step + 16, ny * step + 16)
				q.transform = Transform2D(0, a)
				q.motion = b - a
				if space.cast_motion(q)[0] < 1.0:
					continue          # a thin wall between the two samples
				var j := ny * gw + nx
				adj.get_or_add(i, []).append(j)
				adj.get_or_add(j, []).append(i)
				var za := zone_at(a)
				var zb := zone_at(b)
				if za != zb:
					var key := "%d-%d" % [mini(za, zb), maxi(za, zb)]
					if not found.has(key):
						found[key] = a / T
	print("MAPCHECK connections found on foot:")
	var ok := true
	for k in found:
		var good := expected.has(k)
		ok = ok and good
		print("  %s %s  (e.g. near tile %s)" % [k, "ok" if good else "NOT ON PAPER MAP", found[k].round()])
	for k in expected:
		if not found.has(k):
			ok = false
			print("  %s MISSING (no walkable route)" % k)
	for p in interiors.portals:      # walking through a door
		var c: Vector2 = (p.rect as Rect2).get_center()
		var i := int(c.y / step) * gw + int(c.x / step)
		var j := int(p.to.y / step) * gw + int(p.to.x / step)
		adj.get_or_add(i, []).append(j)
	# Reachability from the spawn point.
	var start := int(SPAWN.y * T / step) * gw + int(SPAWN.x * T / step)
	var seen := {start: true}
	var queue := [start]
	while not queue.is_empty():
		var i: int = queue.pop_back()
		for j in adj.get(i, []):
			if not seen.has(j):
				seen[j] = true
				queue.append(j)
	var reached := {}
	for i in seen:
		reached[zone_at(Vector2((i % gw) * step + 16, (i / gw) * step + 16))] = true
	print("MAPCHECK locations reachable from the Square: %s" % str(reached.keys()))
	print("MAPCHECK walkable cells: %d of %d, reached: %d" % [Array(walk).count(1), gw * gh, seen.size()])
	# Milestone 10: every objective spot is open ground, in its location, and reachable.
	for k in Objectives.KINDS:
		var info: Dictionary = Objectives.KINDS[k]
		var sp: Vector2 = info.spot * T
		q.transform = Transform2D(0, sp)
		q.motion = Vector2.ZERO
		var free := space.intersect_shape(q, 1).is_empty()
		var near := false
		for dy in [-1, 0, 1]:
			for dx in [-1, 0, 1]:
				if seen.has((int(sp.y / step) + dy) * gw + int(sp.x / step) + dx):
					near = true
		var good: bool = free and near and zone_at(sp) == info.loc
		ok = ok and good
		print("MAPCHECK objective %s at tile %s: %s" % [k, info.spot, "ok" if good else
			"PROBLEM (open %s, reachable %s, zone %d)" % [free, near, zone_at(sp)]])
	for area in Interiors.AREAS:      # milestone 12: every room can be reached through its doors
		var r: Rect2 = Interiors.AREAS[area].rect
		var got := false
		for i in seen:
			if r.has_point(Vector2((i % gw) * step + 16, (i / gw) * step + 16) / T):
				got = true
				break
		ok = ok and got
		print("MAPCHECK interior %s: %s" % [area, "reached" if got else "NOT REACHED"])
	print("MAPCHECK RESULT: %s" % ("PASS" if ok and reached.size() == 8 else "FAIL"))
	get_tree().quit()


# --- match glue ----------------------------------------------------------------------

func _node(id: int) -> Player:
	return world.get_node_or_null("P%d" % id) as Player


## Host: a player's current position (what everyone sees).
func player_pos(id: int) -> Vector2:
	var p := _node(id)
	return p.sync_pos if p else Vector2(INF, INF)


func is_ghost_form(id: int) -> bool:
	var p := _node(id)
	return p != null and p.ghost_form


## Host: everyone to the Square for the start of a match.
func gather_everyone() -> void:
	morning.rpc()


## Dawn (and match start/end): every computer moves its own traveler back to
## the Square and back into its own face.
@rpc("authority", "call_local", "reliable")
func morning() -> void:
	_transform_t = -1.0
	if player == null or not is_instance_valid(player):
		return
	player.ghost_form = false
	var slot: int = Net.players.get(multiplayer.get_unique_id(), {}).get("slot", 0)
	player.position = _spawn_pos(slot)
	player.sync_pos = player.position
	player.velocity = Vector2.ZERO


func _on_match_changed() -> void:
	Net.accepting = not match_node.running()
	_update_hud()


## Match keys. Returns true if the event was used.
func _match_input(event: InputEvent) -> bool:
	var m := match_node
	var me := multiplayer.get_unique_id()
	if event.is_action_pressed("start_match"):
		if Net.online and Net.is_host():
			var err: Variant = m.start_match()
			if not (err is String and err.is_empty()):
				match_ui.show_toast(err)
		return true
	if event.is_action_pressed("ability") and not m.running() and (Net.online or Net.solo):
		# Milestone 11: before the match, Q picks one of the face's three abilities.
		var opt := (abilities.opt_of(me) + 1) % 3
		Net.request_option.rpc_id(1, opt)
		Sound.ui("ui_button_click", -4.0)
		return true
	if not m.running():
		return false
	if event.is_action_pressed("spectate_next") and not m.is_alive(me):
		_spectate_i += 1
		return true
	if not m.is_alive(me) or player == null:
		return false
	if event.is_action_pressed("transform") and m.my_role == "ghost":
		if m.phase != Match.Phase.NIGHT:
			match_ui.show_toast("You can only transform at night.")
		elif not m.hold.is_empty() and m.hold.ghost == me:
			pass
		elif _transform_t < 0.0:
			_transform_t = 0.0
			match_ui.show_toast("Transforming..." if not player.ghost_form else "Taking your face back...")
		return true
	if event.is_action_pressed("interact"):
		if m.my_role == "ghost" and player.ghost_form:
			var target := _nearest_traveler(Match.CATCH_RANGE)
			if target == 0:
				match_ui.show_toast("No one close enough to grab.")
			else:
				m.request_catch.rpc_id(1, target)
		elif not m.hold.is_empty() and m.hold.target != me:
			m.rescue.rpc_id(1)
		elif m.hold.is_empty():
			objectives.set_work.rpc_id(1, true)     # milestone 10: an objective here, or search
		return true
	if event.is_action_pressed("struggle") and not m.hold.is_empty() and m.hold.target == me:
		m.struggle.rpc_id(1)
		return true
	if event.is_action_pressed("ability"):
		abilities.request_use.rpc_id(1, player.tell_on)
		return true
	if event.is_action_pressed("habit") and m.my_role == "ghost":
		player.tell_on = not player.tell_on
		match_ui.show_toast(["You copy {0}'s small habits now." if player.tell_on else
			"You stop copying {0}'s small habits.", m.face_name(me)])
		return true
	return false


## A new role: travelers always have their face's habits; a ghost starts without
## them (the subtle tell) until it presses G.
func _on_role_set(role: String) -> void:
	if player and is_instance_valid(player):
		player.tell_on = role != "ghost"


## Ability effects everyone can see (sent by the host).
func show_fx(kind: String, pos: Vector2, who: int) -> void:
	match kind:
		"flash":
			Sound.at("ab_htet_flash_burst", pos, 0.0, 1400.0)
			var fx := Node2D.new()
			fx.position = pos
			world.add_child(fx)
			var ls := Lighting.add_light(fx, Vector2(0, -70), 7.0, 4.0, Color(1, 1, 0.95))
			var tw := fx.create_tween()
			for l in ls:
				tw.parallel().tween_property(l, "energy", 0.0, 0.7).set_ease(Tween.EASE_IN)
			tw.tween_callback(fx.queue_free)
			if player and is_instance_valid(player) and player.position.distance_to(pos) < 700.0:
				match_ui.white_flash()
		"taps":
			Sound.at("ab_zaw_knuckle_tap_double", pos, 0.0, 500.0)
			var p := _node(who)
			if p and p.visible:
				_float_text(p, "tap tap", 0.9)
		"ring":
			Sound.at("ab_kaung_ringtone_lure", pos, 0.0, 1500.0)
			get_tree().create_timer(4.2).timeout.connect(func(): Sound.at("ab_kaung_ringtone_lure", pos, -1.0, 1500.0))
			var fx := Node2D.new()
			fx.position = pos
			world.add_child(fx)
			var ls := Lighting.add_light(fx, Vector2(0, -10), 0.6, 1.4, Color(0.6, 0.85, 1.0))
			var label := Label.new()
			label.text = "♪ ring ring ♪"
			label.position = Vector2(-60, -60)
			label.size = Vector2(120, 20)
			label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
			label.add_theme_color_override("font_color", Color(0.75, 0.9, 1.0))
			label.add_theme_color_override("font_outline_color", Color(0.05, 0.05, 0.1))
			label.add_theme_constant_override("outline_size", 5)
			label.material = CanvasItemMaterial.new()
			(label.material as CanvasItemMaterial).light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
			fx.add_child(label)
			var tw := fx.create_tween().set_loops(int(Abilities.RING_TIME / 0.8))
			tw.tween_property(ls[0], "energy", 0.2, 0.4)
			tw.parallel().tween_property(ls[1], "energy", 0.2, 0.4)
			tw.tween_property(ls[0], "energy", 1.4, 0.4)
			tw.parallel().tween_property(ls[1], "energy", 1.4, 0.4)
			get_tree().create_timer(Abilities.RING_TIME).timeout.connect(fx.queue_free)
		"film":            # milestone 11: Htet winds his film on after a shot
			var p := _node(who)
			if p and p.visible:
				p.film_wind()
		"headlights":      # Zaw's torch: a bright patch that follows where he faces
			Sound.at("ab_zaw_headlights_burst", pos, 0.0, 1200.0)
			var p := _node(who)
			if p == null:
				return
			var fx := Node2D.new()
			p.add_child(fx)
			var ls := Lighting.add_light(fx, Vector2.ZERO, 3.2, 2.2, Color(1.0, 0.97, 0.85))
			var upd := func():
				if is_instance_valid(fx) and is_instance_valid(p):
					fx.position = Abilities._facing_vec(p.facing) * Abilities.BEAM_RANGE * 0.55 + Vector2(0, -40)
			upd.call()
			var tw := fx.create_tween().set_loops(int(Abilities.BEAM_TIME / 0.05))
			tw.tween_callback(upd).set_delay(0.05)
			get_tree().create_timer(Abilities.BEAM_TIME).timeout.connect(func():
				if is_instance_valid(fx):
					var t2 := fx.create_tween()
					for l in ls:
						t2.parallel().tween_property(l, "energy", 0.0, 0.3)
					t2.tween_callback(fx.queue_free))
		"aura":            # Daw Khin Mya's Calming presence: a soft warm glow around her
			Sound.at("ab_dkm_listen_swell", pos, -6.0, 600.0)
			var p := _node(who)
			if p == null:
				return
			var fx := Node2D.new()
			p.add_child(fx)
			var ls := Lighting.add_light(fx, Vector2(0, -30), 1.4, 0.5, Color(1.0, 0.8, 0.55))
			var tw := fx.create_tween()
			tw.tween_interval(Abilities.CALMING_TIME - 1.0)
			for l in ls:
				tw.parallel().tween_property(l, "energy", 0.0, 1.0).set_delay(Abilities.CALMING_TIME - 1.0)
			tw.tween_callback(fx.queue_free)
		_:
			# Any other kind is a sound name, heard by whoever is near (milestone 8).
			Sound.at(kind, pos, 0.0, 700.0)


## A speech bubble over a living player who said something in the day.
func _show_bubble(from: int, entry: Dictionary) -> void:
	var p := _node(from)
	if p == null or not p.visible:
		return
	var old := p.get_node_or_null("Bubble")
	if old:
		old.free()
	var mine := from == multiplayer.get_unique_id()
	var text := Lang.msg(entry.msg) if entry.has("msg") else str(entry.get("text", ""))
	var bubble := NinePatchRect.new()
	bubble.name = "Bubble"
	bubble.texture = load("res://assets/ui/vote/chat_bubble_mine.png" if mine else "res://assets/ui/vote/chat_bubble.png")
	bubble.patch_margin_left = 12
	bubble.patch_margin_top = 10
	bubble.patch_margin_right = 12
	bubble.patch_margin_bottom = 20
	bubble.light_mask = Lighting.PROP_LAYER
	bubble.z_index = 2
	var label := Label.new()
	label.text = text
	label.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
	label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	label.add_theme_font_size_override("font_size", 13)
	label.add_theme_color_override("font_color", Color(0.24, 0.17, 0.1))
	label.position = Vector2(12, 7)
	label.light_mask = Lighting.PROP_LAYER
	var width := clampf(label.get_theme_font("font").get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, 13).x + 4, 40, 220)
	label.size = Vector2(width, 0)
	bubble.add_child(label)
	p.add_child(bubble)
	if p.char_id == "daw_khin_mya" and p.tell_on:
		_glasses_off(p)
	await get_tree().process_frame
	if not is_instance_valid(bubble):
		return
	var h := label.get_combined_minimum_size().y
	bubble.size = Vector2(width + 24, h + 26)
	# The tail (bottom-left, or bottom-right for your own) points at the head.
	bubble.position = Vector2(-18 if not mine else -bubble.size.x + 18, -200 - bubble.size.y)
	var tw := bubble.create_tween()
	tw.tween_interval(5.0)
	tw.tween_property(bubble, "modulate:a", 0.0, 0.6)
	tw.tween_callback(bubble.queue_free)


## Daw Khin Mya's habit (milestone 11): she takes her reading glasses off to
## speak and holds them at her chest. A ghost wearing her face keeps them on.
func _glasses_off(p: Player) -> void:
	var old := p.get_node_or_null("Glasses")
	if old:
		old.free()
	Sound.at("ab_dkm_glasses_fold", p.position, -8.0, 500.0)
	var g := Node2D.new()
	g.name = "Glasses"
	g.position = Vector2(4, -86)
	g.z_index = 1
	for x in [-5.0, 5.0]:
		var lens := Line2D.new()
		lens.width = 1.5
		lens.default_color = Color(0.85, 0.85, 0.9)
		var pts := PackedVector2Array()
		for k in 13:
			pts.append(Vector2(x, 0) + Vector2.from_angle(k * TAU / 12.0) * Vector2(4, 3))
		lens.points = pts
		g.add_child(lens)
	var bridge := Line2D.new()
	bridge.width = 1.5
	bridge.default_color = Color(0.85, 0.85, 0.9)
	bridge.points = PackedVector2Array([Vector2(-1, -1), Vector2(1, -1)])
	g.add_child(bridge)
	p.add_child(g)
	get_tree().create_timer(5.0).timeout.connect(func():
		if is_instance_valid(g):
			Sound.at("ab_dkm_glasses_unfold", p.position, -8.0, 500.0)
			g.queue_free())


func _float_text(p: Node2D, text: String, seconds: float) -> void:
	var label := Label.new()
	label.text = text
	label.position = Vector2(-50, -200)
	label.size = Vector2(100, 20)
	label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	label.add_theme_font_size_override("font_size", 13)
	label.add_theme_color_override("font_color", Color(1, 0.95, 0.8))
	label.add_theme_color_override("font_outline_color", Color(0.1, 0.07, 0.05))
	label.add_theme_constant_override("outline_size", 4)
	label.light_mask = Lighting.PROP_LAYER
	label.z_index = 1
	p.add_child(label)
	var tw := label.create_tween()
	tw.tween_property(label, "position:y", -225.0, seconds)
	tw.parallel().tween_property(label, "modulate:a", 0.0, seconds)
	tw.tween_callback(label.queue_free)


func _nearest_traveler(max_d: float) -> int:
	var best := 0
	var best_d := max_d
	for p in _players():
		var id: int = p.get_multiplayer_authority()
		if p == player or not match_node.is_alive(id) or p.ghost_form:
			continue
		var d := player.position.distance_to(p.position)
		if d <= best_d:
			best_d = d
			best = id
	return best


## Every frame: who is visible, who may move, holds, transforming, spectating.
func _update_match_view(delta: float) -> void:
	var m := match_node
	var me := multiplayer.get_unique_id()
	for p in _players():
		var id: int = p.get_multiplayer_authority()
		var gone := m.running() and not m.is_alive(id)
		p.visible = not gone
		p.held = not m.hold.is_empty() and (m.hold.target == id or m.hold.ghost == id)
		p.shaken = m.running() and abilities.is_shaken(id)
		p.ducking = m.running() and abilities.is_ducking(id)
	if abilities.char_of(me) == "may_thu":       # keep the triage list fresh
		var key := "%s|%s|%s" % [str(m.alive), str(m.hold), str(abilities.shaken.keys())]
		if key != _list_key:
			_list_key = key
			_update_player_list()
	if player == null or not is_instance_valid(player):
		return
	if _transform_t >= 0.0:
		_transform_t += delta
		if m.phase != Match.Phase.NIGHT or not m.is_alive(me):
			_transform_t = -1.0
		elif abilities.jammed_at(player.position):     # milestone 11: Su Lae's Jam
			_transform_t = -1.0
			match_ui.show_toast("Something here jams the change. Move away from the humming.")
		elif _transform_t >= TRANSFORM_TIME:
			_transform_t = -1.0
			player.ghost_form = not player.ghost_form
	player.frozen = (m.running() and not m.can_move(me)) or _transform_t >= 0.0 \
		or (chat != null and chat.is_typing()) or menu.visible or objectives.is_working(me) \
		or (m.running() and abilities.is_ducking(me))
	player.speed_k = abilities.speed_factor(me, player.position, player.ghost_form) if m.running() else 1.0
	if player.ducking and player.light_on:      # Duck: the light goes out
		player.toggle_light()


## Where the camera looks: yourself, or (when lost) the living player you watch.
func _camera_target() -> Vector2:
	var m := match_node
	if not m.running() or m.is_alive(multiplayer.get_unique_id()):
		return player.position
	var living := m.living()
	if living.is_empty():
		return player.position
	var p := _node(living[_spectate_i % living.size()])
	return p.position if p else player.position


# --- test bots (command line: -- --bot, host: --autostart=N) ---------------------------

var _bot_t := 0.0

func _physics_process(delta: float) -> void:
	var args := OS.get_cmdline_user_args()
	_update_vision(delta)
	if Net.is_host() and Net.online and not match_node.running() and match_node.phase == Match.Phase.LOBBY:
		for a in args:
			if a.begins_with("--autostart=") and Net.players.size() >= int(a.substr(12)):
				match_node.start_match()
	if not ("--bot" in args) or player == null or not is_instance_valid(player):
		return
	var m := match_node
	var me := multiplayer.get_unique_id()
	_bot_t += delta
	player.steer = Vector2.ZERO
	if not m.running() or not m.is_alive(me):
		return
	if m.phase == Match.Phase.VOTE and not m.voted.has(me) and _bot_t > 2.0:
		_bot_t = 0.0
		var options: Array = m.living().filter(func(id): return id != me)
		options.append(0)
		m.cast_vote.rpc_id(1, options.pick_random())
	if m.phase == Match.Phase.DAY and abilities.key_of(me) == "develop" and randf() < 0.01:
		abilities.request_use.rpc_id(1, player.tell_on)     # milestone 11: show the photo
	if m.phase != Match.Phase.NIGHT:
		return
	if m.my_role == "ghost":
		if not player.ghost_form:
			if _transform_t < 0.0:
				abilities.request_use.rpc_id(1, player.tell_on)   # the face's trick first
				_transform_t = 0.0
			return
		var target := _nearest_traveler(INF)
		if target == 0:
			return
		var tpos := _node(target).position
		var aim := interiors.route(player.position, tpos)
		var to := aim - player.position
		if aim != tpos or to.length() > Match.CATCH_RANGE * 0.6:
			player.steer = to.normalized()
		elif m.hold.is_empty() and _bot_t > 1.0:
			_bot_t = 0.0
			m.request_catch.rpc_id(1, target)
	else:
		_bot_traveler(me, delta)
		if not m.hold.is_empty() and m.hold.target == me and randf() < 0.12:
			m.struggle.rpc_id(1)
		# Abilities now and then (the host refuses when on cooldown or used up).
		var held_htet: bool = player.char_id == "htet" and not m.hold.is_empty() and m.hold.target == me
		var steady: bool = abilities.key_of(me) == "steady" and not m.hold.is_empty() and m.hold.target != me \
			and player.position.distance_to(player_pos(m.hold.target)) < Abilities.STEADY_RANGE
		if randf() < (0.05 if held_htet or steady else 0.003):
			abilities.request_use.rpc_id(1, player.tell_on)




# --- milestone 8: footsteps and the vision mask ----------------------------------------------

## The ground under a point, for footsteps: [surface, dark zone].
func surface_at(pos: Vector2) -> Array:
	var area := Interiors.area_at(pos)
	if not area.is_empty():
		return [Interiors.AREAS[area].steps, false]
	var zone := zone_at(pos)
	var dark: bool = LOCATIONS[zone].dark
	if zone == 7:
		return ["mud", dark]
	if not _on_path(pos / T):
		return ["grass", dark]
	if zone == 4 or zone == 6:
		return ["brick", dark]     # the Record Office steps, the Well surround
	return ["dirt", dark]


## At night you only see other travelers inside your own light, or lit ones
## (torch on, or under a lantern) further off, and only with nothing in the
## way. The lost see everyone. The client hides them; the host still sends
## every position (fine for friends, see the 2D plan §3).
func _update_vision(delta: float) -> void:
	_vis_t -= delta
	if _vis_t > 0.0:
		return
	_vis_t = 1.0 / 15.0
	var me_p := player
	var m := match_node
	var all := me_p == null or not is_instance_valid(me_p) or not night \
		or (m.running() and not m.is_alive(multiplayer.get_unique_id()))
	for p in _players():
		_see[p] = all or p == me_p or _can_see(me_p, p)


func _can_see(v: Player, t: Player) -> bool:
	var d := v.position.distance_to(t.position)
	# Milestone 11: Kaung ducking is only seen up close; a ghost in Zaw's headlights by all.
	var tid := t.get_multiplayer_authority()
	if abilities.is_ducking(tid) and d > Abilities.DUCK_SEEN:
		return false
	if abilities.is_revealed(tid) and d <= SEE_FAR:
		return true
	var own := 384.0 * v.light_radius * 0.85         # the hand light's radius (512 px texture x 1.5)
	if v.ghost_form:
		own = 420.0                                  # the ghost sees in the dark
	elif not v.light_on:
		own = 170.0
	if d > own:
		if d > SEE_FAR:
			return false
		var lit := t.light_on and not t.ghost_form
		if not lit:
			for i in range(0, lamp_lights.size(), 2):
				if lamp_lights[i].enabled and lamp_lights[i].position.distance_to(t.position) < 300.0:
					lit = true
					break
		if not lit:
			return false
	var q := PhysicsRayQueryParameters2D.create(v.position + Vector2(0, -6), t.position + Vector2(0, -6), 1)
	return get_world_2d().direct_space_state.intersect_ray(q).is_empty()


func _fade_vision(delta: float) -> void:
	for p in _players():
		var target := 1.0 if _see.get(p, true) else 0.0
		p.seen = move_toward(p.seen, target, delta * 5.0)
		p.modulate.a = p.seen
	for p in _see.keys():
		if not is_instance_valid(p):
			_see.erase(p)


## F12 (milestone 9): saves what is on screen to user://screenshots/
## (Settings > Open the screenshot folder). For bug reports and the itch.io page.
func _screenshot() -> void:
	var img := get_viewport().get_texture().get_image()
	DirAccess.make_dir_recursive_absolute("user://screenshots")
	var t := Time.get_datetime_dict_from_system()
	var path := "user://screenshots/kyat_ywar_%04d%02d%02d_%02d%02d%02d.png" % [t.year, t.month, t.day, t.hour, t.minute, t.second]
	if img and img.save_png(path) == OK:
		Sound.ui("ui_button_click", -4.0)
		match_ui.show_toast("Screenshot saved.")


## Test bots (milestone 10): most travelers walk to the nearest open objective
## and work on it; the rest wander and search now and then. Straight-line
## steering with a sidestep when stuck (bots have no path finding).
var _bot_last := Vector2.ZERO
var _bot_stuck := 0.0
var _bot_side := 0.0

func _bot_traveler(me: int, delta: float) -> void:
	if objectives.is_working(me):
		return
	var goal := Vector2.INF
	if me % 3 != 0:
		for o in objectives.active:
			if o.done:
				continue
			var spot: Vector2 = Objectives.KINDS[o.kind].spot * T
			if goal == Vector2.INF or spot.distance_to(player.position) < goal.distance_to(player.position):
				goal = spot
	if goal == Vector2.INF:
		player.steer = Vector2.from_angle(_bot_t * 0.5 + me % 7).normalized() * 0.6
		if randf() < 0.004:
			objectives.set_work.rpc_id(1, true)
		return
	var aim := interiors.route(player.position, goal)     # milestone 12: through the doors
	var to := aim - player.position
	if aim == goal and to.length() < 60.0:
		player.steer = Vector2.ZERO
		objectives.set_work.rpc_id(1, true)
		return
	if _bot_side > 0.0:
		_bot_side -= delta
		player.steer = to.normalized().orthogonal() * (1.0 if me % 2 == 0 else -1.0)
		return
	player.steer = to.normalized()
	_bot_stuck = _bot_stuck + delta if player.position.distance_to(_bot_last) < 1.0 else 0.0
	_bot_last = player.position
	if _bot_stuck > 1.0:
		_bot_stuck = 0.0
		_bot_side = 1.2
