class_name Objectives
extends Node
## Milestone 10: night objectives, lanterns, traces and searching, after the
## paper prototype (playtest/paper_prototype_kit_v0.1.html) and the rules
## (docs/GAMEPLAY_RULES.md: "night is investigation, objectives and hunting").
##
## - Every night the host draws 3 of the 6 objectives. Hold E at the spot to
##   work on one; the bar fills, faster with more people. A ghost may pretend,
##   but its work never counts (others can see the bar not moving).
## - Everyone working on an objective when it is done gets a lantern (max 2).
##   A lantern breaks a grab by itself (then it is used up), and it lights
##   further in the dark zones.
## - Fewer than 2 of the 3 done: the village lanterns stay dark next night.
## - Every transformation and catch attempt leaves a trace. Hold E anywhere
##   else to search: you find the traces close by (and take them, so they are
##   gone for everyone else, the ghost cleaning up included).
## - Passives: Su Lae's Quick fix (repairs 1.6x), Daw Khin Mya's Old script
##   (the record page 2x; she reads a trace's exact time).
## Host-authoritative like abilities.gd: clients ask, the host decides and
## pushes the public state.

signal changed

## spot = tiles (checked by --checkmap), time = seconds for one worker.
const KINDS := {
	"lamps": {"name": "Light the lamps", "loc": 2, "spot": Vector2(13.5, 23.2), "time": 6.0,
		"icon": "item_matches", "sound": "int_lantern_light_on"},
	"record": {"name": "Copy the record page", "loc": 4, "spot": Interiors.RECORD_SPOT, "time": 8.0,
		"icon": "item_record_page", "sound": "int_paper_rustle", "records": true},
	"water": {"name": "Draw water for the elder", "loc": 6, "spot": Vector2(12.0, 43.0), "time": 7.0,
		"icon": "item_water_bucket", "sound": "int_well_rope_bucket"},
	"speaker": {"name": "Wake the loudspeaker", "loc": 3, "spot": Vector2(30.8, 28.8), "time": 14.0,
		"icon": "item_lantern", "sound": "int_loudspeaker_wake", "repair": true},
	"van": {"name": "Check the van", "loc": 1, "spot": Vector2(29.5, 8.2), "time": 7.0,
		"icon": "item_van_key", "sound": "int_door_close", "repair": true},
	"doorway": {"name": "Photograph the doorway", "loc": 5, "spot": Interiors.DOORWAY_SPOT, "time": 5.0,
		"icon": "item_film_roll", "sound": "ab_htet_camera_shutter"},
}
const PER_NIGHT := 3
const NEEDED := 2
const RANGE := 90.0
const SEARCH_TIME := 2.0
const SEARCH_RANGE := 220.0
const MAX_LANTERNS := 2
const HUD := "res://assets/ui/night_hud/"
const T := 64.0                # tile size (village.gd)

var m: Match
var village: Node
var abilities: Abilities

# Public state (pushed by the host).
var active: Array = []       # [{"kind", "progress" 0..1, "done"}]
var lanterns := {}           # peer id -> lanterns held
var working := {}            # peer id -> {"what": kind or "search", "t": search seconds}
var dark_tonight := false

# Host only.
var _traces: Array = []      # [{"pos", "night", "at" (s into the night), "cause"}]
var _search_from := {}       # peer id -> where the search started
var _push_t := 0.0

# Local view.
var _markers: Array[Node2D] = []
var _spots := {}             # kind -> Node2D world marker
var hud: CanvasLayer
var panel: NinePatchRect
var rows: VBoxContainer
var lantern_label: Label
var ring: TextureProgressBar
var ring_label: Label
var prompt: Label


func _ready() -> void:
	_build_hud()


func me() -> int:
	return multiplayer.get_unique_id()


func is_working(id: int) -> bool:
	return working.has(id)


func lantern_count(id: int) -> int:
	return lanterns.get(id, 0)


# --- host: match hooks ------------------------------------------------------------------

func reset() -> void:
	active.clear()
	lanterns.clear()
	working.clear()
	_traces.clear()
	dark_tonight = false
	_clear_markers.rpc()
	_push()


func on_night() -> void:
	working.clear()
	var kinds := KINDS.keys()
	kinds.shuffle()
	for a in OS.get_cmdline_user_args():     # tests: --tasks=doorway,record,lamps
		if a.begins_with("--tasks="):
			kinds = Array(a.substr(8).split(",")).filter(func(k): return KINDS.has(k))
	active.clear()
	for k in kinds.slice(0, PER_NIGHT):
		active.append({"kind": k, "progress": 0.0, "done": false})
	print("MATCH objectives tonight: %s" % str(kinds.slice(0, PER_NIGHT)))
	village.set_lamps.rpc(not dark_tonight)
	_push()


## Dawn: the result of the night, as a Lang message (and whether the next
## night is dark).
func on_dawn() -> Variant:
	working.clear()
	_clear_markers.rpc()
	if active.is_empty():
		return ""
	var done := active.filter(func(o): return o.done).size()
	var left: Array = active.filter(func(o): return not o.done).map(func(o): return "#" + KINDS[o.kind].name)
	dark_tonight = done < NEEDED
	print("MATCH objectives done: %d of %d" % [done, active.size()])
	var parts: Array = [["Objectives done: {0} of {1}.", done, active.size()]]
	if not left.is_empty():
		var fmt := ", ".join(PackedStringArray(range(left.size()).map(func(i): return "{%d}" % i)))
		parts.append(["Not done: {0}.", [fmt] + left])
	if dark_tonight:
		parts.append("#Too few: tonight the village lanterns stay dark.")
	_push()
	var fmt2 := " ".join(PackedStringArray(range(parts.size()).map(func(i): return "{%d}" % i)))
	return [fmt2] + parts


## Every transformation and catch attempt leaves a trace where it happened.
func add_trace(pos: Vector2, cause: String) -> void:
	if not m.is_host() or m.phase != Match.Phase.NIGHT:
		return
	var at: float = m.durations.get(Match.Phase.NIGHT, 180.0) - m.time_left
	_traces.append({"pos": pos, "night": m.night_no, "at": at, "cause": cause, "len": m.durations.get(Match.Phase.NIGHT, 180.0)})


## Host: how many unfound traces lie within `r` of `pos` (Htet's photos, milestone 11).
func traces_near(pos: Vector2, r: float) -> int:
	var n := 0
	for t in _traces:
		if (t.pos as Vector2).distance_to(pos) <= r:
			n += 1
	return n


## A lantern breaks a grab by itself. Returns true if one was used.
func use_lantern(target: int) -> bool:
	if lanterns.get(target, 0) <= 0:
		return false
	lanterns[target] -= 1
	if lanterns[target] <= 0:
		lanterns.erase(target)
	_push()
	return true


# --- host: working ----------------------------------------------------------------------

## Owner: E held down (on = true) or let go.
@rpc("any_peer", "call_local", "reliable")
func set_work(on: bool) -> void:
	if not m.is_host():
		return
	var who := m._sender()
	if not on:
		if working.has(who):
			working.erase(who)
			_push()
		return
	if m.phase != Match.Phase.NIGHT or not m.is_alive(who) or village.is_ghost_form(who) or not m.can_move(who):
		return
	var pos: Vector2 = village.player_pos(who)
	var kind := _objective_near(pos)
	if not kind.is_empty():
		working[who] = {"what": kind, "t": 0.0}
		abilities._fx.rpc("int_paper_rustle" if kind == "record" else "int_search_rummage", pos, who)
	else:
		working[who] = {"what": "search", "t": 0.0}
		_search_from[who] = pos
		abilities._fx.rpc("int_search_rummage", pos, who)
	_push()


func _objective_near(pos: Vector2) -> String:
	for o in active:
		if not o.done and (KINDS[o.kind].spot * T).distance_to(pos) <= RANGE:
			return o.kind
	return ""


func _rate(id: int, kind: String) -> float:
	if m._roles.get(id, "") == "ghost":
		return 0.0                                   # pretending: nothing happens
	var info: Dictionary = KINDS[kind]
	var ch := abilities.char_of(id)
	if info.get("repair", false) and ch == "su_lae":
		return 1.6                                   # Quick fix
	if info.get("records", false) and ch == "daw_khin_mya":
		return 2.0                                   # Old script
	return 1.0


func _process(delta: float) -> void:
	_update_view(delta)
	if not m or not m.is_host() or working.is_empty():
		return
	if m.phase != Match.Phase.NIGHT:
		working.clear()
		_push()
		return
	var rates := {}
	for id in working.keys():
		var w: Dictionary = working[id]
		var pos: Vector2 = village.player_pos(id)
		var ok: bool = m.is_alive(id) and not village.is_ghost_form(id) and m.can_move(id)
		if w.what == "search":
			ok = ok and pos.distance_to(_search_from.get(id, pos)) < 40.0
		else:
			ok = ok and (KINDS[w.what].spot * T).distance_to(pos) <= RANGE + 10.0
		if not ok:
			working.erase(id)
			continue
		if w.what == "search":
			w.t += delta
			if w.t >= SEARCH_TIME:
				working.erase(id)
				_finish_search(id)
		else:
			rates[w.what] = rates.get(w.what, 0.0) + _rate(id, w.what)
	for o in active:
		if o.done or not rates.has(o.kind):
			continue
		o.progress = minf(1.0, o.progress + delta * rates[o.kind] / KINDS[o.kind].time)
		if o.progress >= 1.0:
			_complete(o)
	_push_t += delta
	if _push_t > 0.25:
		_push_t = 0.0
		_push()


func _complete(o: Dictionary) -> void:
	o.done = true
	var info: Dictionary = KINDS[o.kind]
	print("MATCH objective done: %s" % info.name)
	abilities._fx.rpc(info.sound, info.spot * T, 0)
	for id in working.keys():
		if working[id].what != o.kind:
			continue
		working.erase(id)
		if m._roles.get(id, "") == "ghost":
			m._toast_to(id, ["Done: {0}.", "#" + info.name])
			continue
		lanterns[id] = mini(MAX_LANTERNS, lanterns.get(id, 0) + 1)
		m._toast_to(id, ["Done: {0}. You get a lantern.", "#" + info.name])
	_push()


func _finish_search(id: int) -> void:
	var pos: Vector2 = village.player_pos(id)
	var found := []
	for t in _traces.duplicate():
		if (t.pos as Vector2).distance_to(pos) <= SEARCH_RANGE:
			found.append(t)
			_traces.erase(t)
	print("MATCH search: %s found %d trace(s)" % [m.player_name(id), found.size()])
	if found.is_empty():
		m._toast_to(id, "You search the ground. Nothing here.")
		return
	var exact: bool = abilities.char_of(id) == "daw_khin_mya" and m._roles.get(id, "") != "ghost"
	for t in found:
		var what := "#wet marks: something changed form here" if t.cause == "transform" \
			else "#scuffed ground: someone was grabbed here"
		var when: String
		if exact:      # Old script: she reads the marks like a record
			when = "%d:%02d" % [int(t.at) / 60, int(t.at) % 60]
			abilities.add_note(id, ["Night {0}, {1} in · {2}: {3}.", t.night, when, "#" + village.location_name(t.pos), what])
		else:
			var k: float = t.at / maxf(1.0, t.len)
			when = "#early in the night" if k < 0.34 else ("#in the middle of the night" if k < 0.67 else "#late in the night")
			abilities.add_note(id, ["Night {0}, {1} · {2}: {3}.", t.night, when, "#" + village.location_name(t.pos), what])
		_show_marker_to(id, t.pos, t.cause)


func _show_marker_to(id: int, pos: Vector2, cause: String) -> void:
	if id == me():
		_recv_marker(pos, cause)
	else:
		_recv_marker.rpc_id(id, pos, cause)


# --- sync --------------------------------------------------------------------------------

func _push() -> void:
	var s := {"active": active, "lanterns": lanterns, "working": working, "dark": dark_tonight}
	if Net.online:
		_recv_state.rpc(s)
	else:
		_recv_state(s)


@rpc("authority", "call_local", "reliable")
func _recv_state(s: Dictionary) -> void:
	active = s.active.duplicate(true)
	lanterns = s.lanterns.duplicate()
	working = s.working.duplicate(true)
	dark_tonight = s.dark
	changed.emit()


func send_state_to(id: int) -> void:
	if m.is_host() and Net.online and id != me():
		_recv_state.rpc_id(id, {"active": active, "lanterns": lanterns, "working": working, "dark": dark_tonight})


@rpc("authority", "reliable")
func _recv_marker(pos: Vector2, cause: String) -> void:
	var mk := Sprite2D.new()
	mk.texture = load(HUD + ("marker_wet_trace.png" if cause == "transform" else "marker_something_happened.png"))
	mk.position = pos + Vector2(0, -16)
	mk.light_mask = Lighting.PROP_LAYER       # seen in light, like the ground it is on
	mk.z_index = 1
	village.world.add_child(mk)
	_markers.append(mk)
	Sound.ui("nui_clue_found", -2.0)


@rpc("authority", "call_local", "reliable")
func _clear_markers() -> void:
	for mk in _markers:
		if is_instance_valid(mk):
			mk.queue_free()
	_markers.clear()


# --- local view: world markers and the HUD ------------------------------------------------

func _build_hud() -> void:
	hud = CanvasLayer.new()
	hud.layer = 9
	add_child(hud)
	panel = NinePatchRect.new()
	panel.texture = load(HUD + "objectives_panel.png")
	for side in [SIDE_LEFT, SIDE_TOP, SIDE_RIGHT, SIDE_BOTTOM]:
		panel.set_patch_margin(side, 10)
	panel.position = Vector2(12, 110)
	panel.size = Vector2(320, 150)
	panel.visible = false
	hud.add_child(panel)
	var box := VBoxContainer.new()
	box.position = Vector2(14, 10)
	box.size = Vector2(292, 130)
	box.add_theme_constant_override("separation", 4)
	panel.add_child(box)
	var title := _label("Tonight", 15, Color(0.95, 0.85, 0.6))
	title.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_INHERIT
	box.add_child(title)
	rows = VBoxContainer.new()
	rows.add_theme_constant_override("separation", 3)
	box.add_child(rows)
	var lrow := HBoxContainer.new()
	var tok := TextureRect.new()
	tok.texture = load(HUD + "lantern_token.png")
	tok.custom_minimum_size = Vector2(24, 24)
	tok.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	lrow.add_child(tok)
	lantern_label = _label("", 13, Color(0.93, 0.89, 0.81))
	lrow.add_child(lantern_label)
	box.add_child(lrow)

	ring = TextureProgressBar.new()
	ring.texture_under = load(HUD + "hold_ring_empty.png")
	ring.texture_progress = load(HUD + "hold_ring_fill.png")
	ring.fill_mode = TextureProgressBar.FILL_CLOCKWISE
	ring.max_value = 1.0
	ring.step = 0.001
	ring.position = Vector2(604, 200)
	ring.visible = false
	hud.add_child(ring)
	ring_label = _label("", 14, Color(1, 0.95, 0.85))
	ring_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	ring_label.position = Vector2(440, 276)
	ring_label.size = Vector2(400, 24)
	ring_label.visible = false
	hud.add_child(ring_label)
	prompt = _label("", 15, Color(1, 0.95, 0.85))
	prompt.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	prompt.position = Vector2(340, 560)
	prompt.size = Vector2(600, 24)
	prompt.visible = false
	hud.add_child(prompt)


func _label(text: String, size: int, color: Color) -> Label:
	var l := Label.new()
	l.text = text
	l.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.add_theme_color_override("font_outline_color", Color(0.08, 0.06, 0.04))
	l.add_theme_constant_override("outline_size", 4)
	return l


var _rows_key := ""
func _update_view(delta: float) -> void:
	if m == null or village == null:
		return
	var night: bool = m.running() and m.phase == Match.Phase.NIGHT
	var alive: bool = m.is_alive(me())
	panel.visible = night and alive
	# The panel rows.
	var key := "%s|%s|%d|%s" % [str(active), Lang.lang, lantern_count(me()), str(night)]
	if key != _rows_key and panel.visible:
		_rows_key = key
		for c in rows.get_children():
			c.queue_free()
		for o in active:
			var r := HBoxContainer.new()
			var cb := TextureRect.new()
			cb.texture = load(HUD + ("checkbox_done.png" if o.done else "checkbox_empty.png"))
			r.add_child(cb)
			var info: Dictionary = KINDS[o.kind]
			var text := "%s · %s" % [tr(info.name), tr(village.LOCATIONS[info.loc].name)]
			if not o.done and o.progress > 0.0:
				text += "  %d%%" % int(o.progress * 100.0)
			r.add_child(_label(text, 13, Color(0.6, 0.56, 0.5) if o.done else Color(0.93, 0.89, 0.81)))
			rows.add_child(r)
		lantern_label.text = Lang.msg(["Lanterns: {0}", lantern_count(me())])
	# The world markers at tonight's spots.
	for k in KINDS:
		var o: Variant = null
		for a in active:
			if a.kind == k:
				o = a
		var show: bool = night and o != null and not o.done
		if show and not _spots.has(k):
			_spots[k] = _make_spot(k)
		if _spots.has(k):
			_spots[k].visible = show
			_spots[k].position.y = KINDS[k].spot.y * T - 70.0 + sin(Time.get_ticks_msec() / 400.0) * 4.0
	# The work ring and the prompt.
	var mine: Dictionary = working.get(me(), {})
	ring.visible = night and not mine.is_empty()
	ring_label.visible = ring.visible
	if ring.visible:
		if mine.what == "search":
			ring.value = clampf(float(mine.t) / SEARCH_TIME + delta, 0.0, 1.0)
			ring_label.text = tr("Searching...")
		else:
			for a in active:
				if a.kind == mine.what:
					ring.value = a.progress
			ring_label.text = tr(KINDS[mine.what].name)
	var p: Player = village.player
	prompt.visible = false
	if night and alive and mine.is_empty() and p and is_instance_valid(p) and not p.ghost_form:
		var near := _objective_near(p.position)
		prompt.visible = true
		prompt.text = Lang.msg(["Hold E: {0}", "#" + KINDS[near].name]) if not near.is_empty() else tr("Hold E: search for traces")
		prompt.modulate.a = 1.0 if not near.is_empty() else 0.55


func _make_spot(kind: String) -> Node2D:
	var n := Node2D.new()
	n.position = KINDS[kind].spot * T + Vector2(0, -70)
	n.z_index = 2
	var s := Sprite2D.new()
	s.texture = load(HUD + KINDS[kind].icon + ".png")
	var mat := CanvasItemMaterial.new()
	mat.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
	s.material = mat
	s.modulate = Color(1, 0.95, 0.8, 0.85)
	n.add_child(s)
	village.world.add_child(n)
	return n
