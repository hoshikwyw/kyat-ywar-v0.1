class_name SoundDirector
extends Node
## Milestone 8: picks the music and ambience for the moment and plays the
## sounds of match events. It only watches the state every computer already
## has (phase, hold, ghost forms...), so it needs no network messages.
## Footsteps are in player.gd; ability sounds in village.show_fx; vote
## screen sounds in vote_screen.gd; button clicks in the Sound autoload.

var village: Node
var m: Match

var _phase := -1
var _hold := {}
var _forms := {}             # peer id -> ghost_form last frame
var _presence := {}          # peer id -> AudioStreamPlayer2D (ghost-form loop)
var _drip_t := {}            # peer id -> seconds to the next drip
var _drone: AudioStreamPlayer2D
var _ring: AudioStreamPlayer
var _heart: AudioStreamPlayer
var _tick := -1
var _cooldown_was := 0.0
var _lamps: Array[AudioStreamPlayer2D] = []


func setup(v: Node) -> void:
	village = v
	m = v.match_node
	Sound.world = v.world
	# A soft flame flutter on every lantern (heard only close by, at night).
	for i in range(0, v.lamp_lights.size(), 2):
		var spot := Node2D.new()
		spot.position = (v.lamp_lights[i] as PointLight2D).position
		v.add_child(spot)
		var p := Sound.attach(spot, "int_lantern_flicker_loop", -10.0, 380.0)
		if p:
			p.set_meta("light", v.lamp_lights[i])
			_lamps.append(p)
	v.chat.received.connect(_on_chat)


func _me() -> int:
	return multiplayer.get_unique_id()


func _process(delta: float) -> void:
	if village == null:
		return
	_music()
	_ambience()
	_phase_cues()
	_holds()
	_ghosts(delta)
	_heartbeat()
	_ability_ready()
	for p in _lamps:
		p.stream_paused = not (p.get_meta("light") as PointLight2D).enabled


# --- music ---------------------------------------------------------------------------------

func _music() -> void:
	if village.credits and village.credits.playing:
		Sound.music("credits")
		return
	var story_id: String = village.story.current_id()
	if story_id.begins_with("INTRO"):
		Sound.music("intro_story")
		return
	if not (Net.online or Net.solo):
		Sound.music("main_menu")
		return
	var me := _me()
	match m.phase:
		Match.Phase.LOBBY:
			Sound.music("lobby" if Net.online else "")
			return
		Match.Phase.END:
			Sound.music("ending_travelers_win" if m.winner == "travelers" else "ending_ghost_wins", 1.0)
			return
		Match.Phase.ROLES, Match.Phase.RESULT:
			Sound.music("", 1.5)
			return
	if not m.is_alive(me):
		Sound.music("lost_spectator")
		return
	match m.phase:
		Match.Phase.NIGHT:
			Sound.music("night")
			_night_layers()
		Match.Phase.DAY:
			Sound.music("day_discussion")
		Match.Phase.VOTE:
			# The countdown track is exactly 30 s; start it where the vote clock is.
			Sound.music("vote_countdown_30s", 0.3, maxf(0.0, 30.0 - m.time_left))


## Tension when the ghost is out in its own form; chase when it is close to
## you, or a catch is happening near you.
func _night_layers() -> void:
	var me_p: Player = village.player
	var tension := 0.0
	var chase := 0.0
	for p in village._players():
		if p.ghost_form and p.visible:
			tension = 1.0
			if me_p and p != me_p and p.position.distance_to(me_p.position) < 450.0:
				chase = 1.0
			if me_p and p == me_p:          # you are the ghost: chase when a traveler is close
				for q in village._players():
					if q != p and q.visible and not q.ghost_form and q.position.distance_to(p.position) < 300.0:
						chase = 1.0
	if not m.hold.is_empty():
		var h_pos: Vector2 = village.player_pos(m.hold.target)
		if me_p and (m.hold.target == _me() or m.hold.ghost == _me() or h_pos.distance_to(me_p.position) < 700.0):
			chase = 1.0
	Sound.set_night_layers(tension, chase)


# --- ambience --------------------------------------------------------------------------------

func _ambience() -> void:
	var want := {}
	var night: bool = village.night
	var where: Vector2 = village.cam.position
	var zone: int = village.zone_at(where)
	var dark: bool = village.LOCATIONS.get(zone, {}).get("dark", false)
	var down := -8.0 if (m.phase == Match.Phase.VOTE or m.phase == Match.Phase.RESULT) else 0.0
	if night:
		want["amb_village_night_loop"] = -6.0 + down
		if dark:
			want["amb_dark_zone_drone_loop"] = -8.0 + down
	else:
		want["amb_village_day_loop"] = -8.0 + down
	if zone == 7:
		want["amb_river_loop"] = -5.0 + down
	elif zone == 8:
		want["amb_bamboo_wind_loop"] = -6.0 + down
	Sound.ambience(want)


# --- phases ----------------------------------------------------------------------------------

func _phase_cues() -> void:
	if m.phase != _phase:
		var was := _phase
		_phase = m.phase
		_tick = -1
		if was >= 0:
			match m.phase:
				Match.Phase.NIGHT:
					Sound.ui("ph_night_falls", 0.0, "SFX")
				Match.Phase.DAY:
					Sound.ui("ph_morning_arrives", 0.0, "SFX")
				Match.Phase.VOTE:
					Sound.ui("ph_discussion_start", -2.0, "SFX")
	# The last ten seconds of the night and the day tick.
	if m.phase == Match.Phase.NIGHT or m.phase == Match.Phase.DAY:
		var s := ceili(m.time_left)
		if s != _tick and s <= 10 and s > 0:
			_tick = s
			Sound.ui("ph_last10_tick", -6.0 if s > 3 else -2.0)


# --- catching -------------------------------------------------------------------------------

func _holds() -> void:
	var h: Dictionary = m.hold
	var same: bool = not h.is_empty() and not _hold.is_empty() and h.target == _hold.target
	if not _hold.is_empty() and not same:
		_end_hold(_hold)
	if not h.is_empty() and not same:
		_start_hold(h)
	if _ring and is_instance_valid(_ring) and not h.is_empty():
		_ring.pitch_scale = 1.0 + 0.3 * clampf(float(h.get("t", 0.0)) / Match.HOLD_TIME, 0.0, 1.0)
	_hold = h.duplicate()


func _start_hold(h: Dictionary) -> void:
	var target: Player = village._node(h.target)
	if target == null:
		return
	Sound.at("gh_catch_grab", target.position, 0.0, 1400.0)
	_drone = Sound.attach(target, "gh_hold_drone", -2.0, 1200.0)
	if h.target == _me():
		_ring = Sound.ui("nui_hold_ring_loop", -4.0, "SFX")


func _end_hold(h: Dictionary) -> void:
	for p in [_drone, _ring]:
		if p and is_instance_valid(p):
			var tw: Tween = (p as Node).create_tween()
			tw.tween_property(p, "volume_db", -40.0, 0.25)
			tw.tween_callback(p.queue_free)
	_drone = null
	_ring = null
	var pos: Vector2 = village.player_pos(h.target)
	if not m.running():
		return
	if not m.is_alive(h.target):
		if h.target == _me():
			Sound.ui("gh_caught_lost_sting", 0.0, "SFX")
		else:
			Sound.at("gh_caught_lost_sting", pos, 0.0, 1600.0)
	elif m.phase == Match.Phase.NIGHT:
		Sound.at("gh_break_free", pos, 0.0, 1400.0)


# --- the ghost ---------------------------------------------------------------------------------

func _ghosts(delta: float) -> void:
	for p in village._players():
		var id: int = p.get_multiplayer_authority()
		var form: bool = p.ghost_form and p.visible
		if form != _forms.get(id, false):
			_forms[id] = form
			if m.running() and m.phase == Match.Phase.NIGHT:
				Sound.at("gh_transform_in" if form else "gh_transform_out", p.position, 0.0, 1400.0)
			if form:
				_presence[id] = Sound.attach(p, "gh_presence_loop", -6.0, 520.0)
				_drip_t[id] = randf_range(2.0, 5.0)
			elif _presence.has(id):
				if is_instance_valid(_presence[id]):
					_presence[id].queue_free()
				_presence.erase(id)
		if form:
			_drip_t[id] = _drip_t.get(id, 3.0) - delta
			if _drip_t[id] <= 0.0:
				_drip_t[id] = randf_range(3.0, 7.0)
				Sound.at("gh_drip_up", p.position, -6.0, 600.0, 0.06)
	for id in _forms.keys():
		if not is_instance_valid(village._node(id)):
			_forms.erase(id)
			_presence.erase(id)


## Your heart beats faster as the ghost (in its own form) comes closer.
## Only for living travelers, at night.
func _heartbeat() -> void:
	var me_p: Player = village.player
	var d := INF
	if me_p and m.phase == Match.Phase.NIGHT and m.is_alive(_me()) and m.my_role != "ghost":
		for p in village._players():
			if p != me_p and p.ghost_form and p.visible:
				d = minf(d, p.position.distance_to(me_p.position))
	if d < 800.0:
		if _heart == null or not is_instance_valid(_heart):
			_heart = Sound.ui("gh_danger_heartbeat_loop", -40.0, "SFX")
		if _heart:
			_heart.volume_db = lerpf(-6.0, -30.0, clampf((d - 150.0) / 650.0, 0.0, 1.0))
	elif _heart and is_instance_valid(_heart):
		_heart.volume_db = move_toward(_heart.volume_db, -60.0, 1.0)
		if _heart.volume_db <= -59.0:
			_heart.queue_free()
			_heart = null


# --- small things ------------------------------------------------------------------------------

func _ability_ready() -> void:
	if not m.running() or not m.is_alive(_me()):
		_cooldown_was = 0.0
		return
	var f: float = village.abilities.cooldown_fraction(_me())
	if _cooldown_was > 0.0 and f <= 0.0 and m.phase == Match.Phase.NIGHT:
		Sound.ui("nui_ability_ready", -4.0)
	_cooldown_was = f


func _on_chat(entry: Dictionary) -> void:
	if entry.has("system"):
		return
	if entry.get("from", 0) == _me():
		Sound.ui("ui_quickchat_send" if entry.has("msg") else "ui_chat_message_pop", -6.0)
	else:
		Sound.ui("ui_chat_message_pop", -4.0)
