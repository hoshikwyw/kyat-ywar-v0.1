class_name Abilities
extends Node
## Character abilities (milestone 6), following docs/ABILITIES_COMPARISON_v0.1.md
## (owner decision 2026-12-11) and the "ghost takes a face" rule
## (docs/characters/00_ENSEMBLE_OVERVIEW.md §6).
##
## Each face has one active ability (Q) and one passive. The design gives three
## active options per character (one chosen per match); this milestone builds the
## option that works with the systems the game has now. The others need clues,
## repair objectives, doors or hiding spots, which are not built yet.
##
## A ghost wearing a face uses that face's ability (only in its face, not in
## ghost form). Abilities that make private information are the same for a ghost:
## it simply lies about the result. May Thu's kit is the one with a fake version.
##
## "Shaken" (GAMEPLAY_RULES.md): 20 s after breaking free or seeing a catch
## nearby. Struggling is weaker, a rescue takes two presses, the light flickers.
## It never shows anyone's team.
##
## Like the match, everything is decided on the host; clients send requests.

signal changed
signal note_added(text: Variant)

const INFO := {
	"htet": {
		"name": "Flash", "uses": 1, "per": "match", "cooldown": 0.0,
		"desc": "A bright camera flash: frees anyone being held near you (you too) and blinds a ghost close by for 3 s. Once per match.",
		"passive": "Field notes: catches you see are written down with the time and place.",
	},
	"may_thu": {
		"name": "First-aid kit", "uses": 1, "per": "match", "cooldown": 0.0,
		"desc": "Patch up the nearest traveler (or yourself): the next catch attempt on them fails. Once per match, day or night.",
		"passive": "Triage awareness: the player list shows who is shaken, being taken or lost.",
	},
	"zaw": {
		"name": "Second wind", "uses": 1, "per": "night", "cooldown": 0.0,
		"desc": "A 4 s sprint, much faster than running. Once per night.",
		"passive": "Route sense: you always know which way the next locations are.",
	},
	"su_lae": {
		"name": "Signal sweep", "uses": -1, "per": "", "cooldown": 45.0,
		"desc": "Detect interference: the direction of the latest transformation or catch attempt nearby (last 60 s).",
		"passive": "Quick fix: faster repairs (the van and the loudspeaker).",
	},
	"daw_khin_mya": {
		"name": "Listen", "uses": -1, "per": "", "cooldown": 30.0,
		"desc": "Listen to the dark: the direction of the nearest footsteps or whispers.",
		"passive": "Old script: copies the record page faster, and reads the exact time of a trace.",
	},
	"kaung": {
		"name": "Ringtone", "uses": -1, "per": "", "cooldown": 40.0,
		"desc": "Make your phone ring a little way ahead of you for 8 s. Everyone nearby hears it.",
		"passive": "Light feet: Listen can't hear you walking (running still can be heard).",
	},
}

const SHAKEN_TIME := 20.0
const WITNESS_RANGE := 600.0
const FLASH_RANGE := 170.0
const FLASH_BLIND_RANGE := 280.0
const BLIND_TIME := 3.0
const KIT_RANGE := 120.0
const SPRINT_TIME := 4.0
const SWEEP_RANGE := 1800.0
const SWEEP_MEMORY := 60.0
const LISTEN_RANGE := 1400.0
const RING_RANGE := 1600.0
const RING_TIME := 8.0
const RING_AHEAD := 260.0

var m: Match
var village: Node

# --- public state (the same on every computer) ---
var shaken := {}       # peer id -> seconds left
var blinded := {}      # peer id -> seconds left (Flash on a ghost)
var charges := {}      # peer id -> [uses left (-1 = unlimited), cooldown left]

# --- private ---
var notes: Array = []     # Htet's field notes, Lang messages (only on Htet's computer)

# --- host only ---
var _protected := {}   # peer id -> true: the next catch attempt fails
var _events: Array = []   # interference: {"pos", "time", "by"}
var _forms := {}       # peer id -> last seen ghost_form (to spot transformations)
var _rescue_try := {}  # shaken rescuers who pressed once during this hold
var _push_t := 0.0


static func info_for(char_id: String) -> Dictionary:
	return INFO.get(char_id, {})


func char_of(id: int) -> String:
	return Net.players.get(id, {}).get("char", "")


func is_shaken(id: int) -> bool:
	return shaken.get(id, 0.0) > 0.0


func is_blinded(id: int) -> bool:
	return blinded.get(id, 0.0) > 0.0


## The ability line under the icon (a Lang message).
func charge_text(id: int) -> Variant:
	var info := info_for(char_of(id))
	if info.is_empty():
		return ""
	var c: Array = charges.get(id, [info.uses, 0.0])
	if c[1] > 0.0:
		return ["{0} in {1} s", "#" + info.name, ceili(c[1])]
	if c[0] == 0:
		return ["{0}: used tonight", "#" + info.name] if info.per == "night" else ["{0}: used", "#" + info.name]
	return ["Q: {0} (1 left)", "#" + info.name] if c[0] == 1 else ["Q: {0}", "#" + info.name]


## 0 = ready, 1 = just used (for the cooldown mask over the icon).
func cooldown_fraction(id: int) -> float:
	var info := info_for(char_of(id))
	var c: Array = charges.get(id, [info.get("uses", -1), 0.0])
	if c[0] == 0:
		return 1.0
	return clampf(c[1] / maxf(1.0, info.get("cooldown", 1.0)), 0.0, 1.0)


func _process(delta: float) -> void:
	for d in [shaken, blinded]:
		for id in d.keys():
			d[id] = d[id] - delta
			if d[id] <= 0.0:
				d.erase(id)
	for id in charges:
		charges[id][1] = maxf(0.0, charges[id][1] - delta)
	if not m.is_host() or not m.running():
		return
	_watch_transformations()
	_push_t += delta
	if _push_t > 2.0:        # re-sync timers now and then
		_push_t = 0.0
		_push()


# --- host: match hooks (called by match.gd) -------------------------------------------

func reset(ids: Array) -> void:
	shaken.clear()
	blinded.clear()
	charges.clear()
	_protected.clear()
	_events.clear()
	_forms.clear()
	_rescue_try.clear()
	for id in ids:
		var info := info_for(char_of(id))
		charges[id] = [info.get("uses", -1), 0.0]
	_clear_notes.rpc()
	_push()


func on_night() -> void:
	for id in charges:
		if info_for(char_of(id)).get("per", "") == "night":
			charges[id][0] = 1
	_events.clear()
	_push()


func on_day() -> void:
	shaken.clear()
	blinded.clear()
	_push()


## The next catch attempt on a kit-protected traveler fails.
func use_protection(target: int) -> bool:
	if _protected.has(target):
		_protected.erase(target)
		return true
	return false


func on_catch_attempt(ghost: int, target: int) -> void:
	_rescue_try.clear()
	var pos: Vector2 = village.player_pos(target)
	_events.append({"pos": village.player_pos(ghost), "time": _now(), "by": ghost})
	_note_witnesses(pos, ["{0} was grabbed by something", m.player_name(target)], [ghost, target])


func on_hold_broken(target: int) -> void:
	_rescue_try.clear()
	_shake(target)
	_note_witnesses(village.player_pos(target), ["{0} broke free", m.player_name(target)], [target])
	_push()


func on_caught(target: int, ghost: int) -> void:
	var pos: Vector2 = village.player_pos(target)
	for id in m.living():
		if id != ghost and not village.is_ghost_form(id) and village.player_pos(id).distance_to(pos) <= WITNESS_RANGE:
			_shake(id)
	_note_witnesses(pos, ["{0} was taken", m.player_name(target)], [ghost])
	_push()


## Shaken rescuers need a second press. Returns true when the rescue may go ahead.
func rescue_allowed(who: int) -> bool:
	if not is_shaken(who) or _rescue_try.has(who):
		return true
	_rescue_try[who] = true
	m._toast_to(who, "Your hands are shaking. Press E again!")
	return false


func struggle_factor(id: int) -> float:
	return 0.7 if is_shaken(id) else 1.0


func _shake(id: int) -> void:
	if m.is_alive(id):
		shaken[id] = SHAKEN_TIME
		m._toast_to(id, "You are shaken: your hands tremble and your light flickers for a while.")


func _watch_transformations() -> void:
	for id in m.living():
		var f: bool = village.is_ghost_form(id)
		if _forms.has(id) and _forms[id] != f:
			_events.append({"pos": village.player_pos(id), "time": _now(), "by": id})
			if m.objectives:
				m.objectives.add_trace(village.player_pos(id), "transform")
		_forms[id] = f


## A note for one player (their day notes panel). Used by searching (milestone 10).
func add_note(id: int, text: Variant) -> void:
	if id == m.me():
		_recv_note(text)
	else:
		_recv_note.rpc_id(id, text)


## Htet's passive: a note for every catch he can see.
func _note_witnesses(pos: Vector2, what: Variant, skip: Array) -> void:
	for id in m.living():
		if id in skip or char_of(id) != "htet" or village.is_ghost_form(id):
			continue
		if village.player_pos(id).distance_to(pos) > WITNESS_RANGE:
			continue
		var elapsed: float = m.durations.get(Match.Phase.NIGHT, 180.0) - m.time_left
		var text := ["Night {0}, {1} in · {2}: {3}.", m.night_no, "%d:%02d" % [int(elapsed) / 60, int(elapsed) % 60],
			"#" + village.location_name(pos), what]
		if id == m.me():
			_recv_note(text)
		else:
			_recv_note.rpc_id(id, text)


func _now() -> float:
	return Time.get_ticks_msec() / 1000.0


# --- using an ability -----------------------------------------------------------------

## Owner: asks the host to use this face's ability. `tell` = whether the
## face's small habit plays (always for travelers; a ghost may skip it).
@rpc("any_peer", "call_local", "reliable")
func request_use(tell: bool) -> void:
	if not m.is_host():
		return
	var who := m._sender()
	var ch := char_of(who)
	var info := info_for(ch)
	var problem: Variant = _use_problem(who, info)
	if not (problem is String and problem.is_empty()):
		m._toast_to(who, problem)
		return
	var ghost: bool = m._roles.get(who, "") == "ghost"
	if not ghost:
		tell = true
	var c: Array = charges[who]
	if c[0] > 0:
		c[0] -= 1
	c[1] = info.cooldown
	print("MATCH ability: %s uses %s%s" % [m.player_name(who), info.name, " (ghost)" if ghost else ""])
	var pos: Vector2 = village.player_pos(who)
	match ch:
		"htet": _flash(who, pos)
		"may_thu":
			_fx.rpc("ab_maythu_steady_hands_revive", pos, who)
			_kit(who, pos, ghost)
		"zaw": _second_wind(who, tell)
		"su_lae":
			_fx.rpc("ab_sulae_signal_sweep", pos, who)
			_sweep(who, pos)
		"daw_khin_mya":
			_fx.rpc("ab_dkm_listen_swell", pos, who)
			_listen(who, pos)
		"kaung": _ring(who, pos)
	_push()


func _use_problem(who: int, info: Dictionary) -> Variant:
	if info.is_empty():
		return "This face has no ability."
	if not m.running() or not m.is_alive(who):
		return "Not now."
	if village.is_ghost_form(who):
		return "In ghost form you have no face, and no face's tricks."
	var day_ok: bool = char_of(who) == "may_thu" and m.phase == Match.Phase.DAY
	if m.phase != Match.Phase.NIGHT and not day_ok:
		return ["{0} only works at night.", "#" + info.name]
	var c: Array = charges.get(who, [info.uses, 0.0])
	if c[1] > 0.0:
		return ["{0} is ready in {1} s.", "#" + info.name, ceili(c[1])]
	if c[0] == 0:
		return ["{0} is used up for tonight.", "#" + info.name] if info.per == "night" else ["{0} is used up.", "#" + info.name]
	return ""


func _flash(who: int, pos: Vector2) -> void:
	_fx.rpc("flash", pos, who)
	var h: Dictionary = m.hold
	if not h.is_empty() and (h.target == who or village.player_pos(h.target).distance_to(pos) <= FLASH_RANGE):
		blinded[h.ghost] = BLIND_TIME
		m._break_hold(["A camera flash! {0} is free.", m.player_name(h.target)])
	for id in m.living():
		if id != who and village.is_ghost_form(id) and village.player_pos(id).distance_to(pos) <= FLASH_BLIND_RANGE:
			blinded[id] = BLIND_TIME
			m._toast_to(id, "The flash burns your eyes. You can't move for a moment.")


func _kit(who: int, pos: Vector2, ghost: bool) -> void:
	var target := who
	var best := KIT_RANGE
	for id in m.living():
		if id == who or village.is_ghost_form(id):
			continue
		var d: float = village.player_pos(id).distance_to(pos)
		if d <= best:
			best = d
			target = id
	if not ghost:         # a ghost wearing May Thu's face only pretends
		_protected[target] = true
	if target == who:
		m._toast_to(who, "You patch yourself up. The next grab on you should fail.")
	else:
		m._toast_to(who, ["You patch up {0}. The next grab on them should fail.", m.player_name(target)])
		m._toast_to(target, ["{0} patches you up. You feel safer.", m.player_name(who)])


func _second_wind(who: int, tell: bool) -> void:
	if tell:              # Zaw taps twice on the nearest surface first
		_fx.rpc("taps", village.player_pos(who), who)
	if who == m.me():
		_recv_sprint(SPRINT_TIME)
	else:
		_recv_sprint.rpc_id(who, SPRINT_TIME)


func _sweep(who: int, pos: Vector2) -> void:
	var best: Dictionary = {}
	var now := _now()
	for e in _events:
		if e.by == who or now - e.time > SWEEP_MEMORY:
			continue
		var d: float = (e.pos as Vector2).distance_to(pos)
		if d <= SWEEP_RANGE and (best.is_empty() or e.time > best.time):
			best = e
	if best.is_empty():
		m._toast_to(who, "Signal sweep: the meter stays quiet. No interference nearby.")
		return
	var off: Vector2 = best.pos - pos
	m._toast_to(who, ["Signal sweep: interference to the {0}, {1} ({2} s ago).", _compass(off),
		"#strong, close by" if off.length() < 600.0 else "#weak, far off", int(now - best.time)])


func _listen(who: int, pos: Vector2) -> void:
	var best := 0
	var best_d := LISTEN_RANGE
	var whisper := false
	for id in m.living():
		if id == who:
			continue
		var p := village._node(id) as Player
		if p == null:
			continue
		var d: float = p.sync_pos.distance_to(pos)
		var ghost_form: bool = p.ghost_form
		var heard: bool = ghost_form or p.anim == "run" or (p.anim == "walk" and char_of(id) != "kaung")
		if heard and d >= 60.0 and d < best_d:
			best_d = d
			best = id
			whisper = ghost_form
	if best == 0:
		m._toast_to(who, "Listen: only the wind. Nothing moves nearby.")
		return
	var off: Vector2 = village.player_pos(best) - pos
	m._toast_to(who, ["Listen: {0} to the {1}, {2}.", "#a whisper" if whisper else "#footsteps",
		_compass(off), "#close" if best_d < 500.0 else "#far off"])


func _ring(who: int, pos: Vector2) -> void:
	var p := village._node(who) as Player
	var dir := Vector2.DOWN
	if p:
		dir = {"up": Vector2.UP, "down": Vector2.DOWN, "left": Vector2.LEFT, "right": Vector2.RIGHT}.get(p.facing, Vector2.DOWN)
	var at: Vector2 = pos + dir * RING_AHEAD
	_fx.rpc("ring", at, who)
	_events.append({"pos": at, "time": _now(), "by": who})   # it shows up on a sweep, too
	for id in Net.players:
		if id == who or not m.is_alive(id):
			continue
		var off: Vector2 = at - village.player_pos(id)
		if off.length() <= RING_RANGE:
			m._toast_to(id, ["A phone is ringing to the {0}, close by.", _compass(off)] if off.length() < 500.0
				else ["A phone is ringing to the {0}.", _compass(off)])


## A direction word, as a message argument.
static func _compass(v: Vector2) -> String:
	var names := ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"]
	return "#" + names[wrapi(roundi(v.angle() / (PI / 4.0)), 0, 8)]


# --- client side ------------------------------------------------------------------------

@rpc("authority", "reliable")
func _recv_sprint(seconds: float) -> void:
	if village.player:
		village.player.boost_t = seconds


@rpc("authority", "call_local", "reliable")
func _fx(kind: String, pos: Vector2, who: int) -> void:
	village.show_fx(kind, pos, who)


@rpc("authority", "reliable")
func _recv_note(text: Variant) -> void:
	notes.append(text)
	note_added.emit(text)


@rpc("authority", "call_local", "reliable")
func _clear_notes() -> void:
	notes.clear()
	note_added.emit("")


func _push() -> void:
	var s := {"shaken": shaken, "blinded": blinded, "charges": charges}
	if Net.online:
		_recv_state.rpc(s)
	else:
		_recv_state(s)


@rpc("authority", "call_local", "reliable")
func _recv_state(s: Dictionary) -> void:
	shaken = s.shaken.duplicate()
	blinded = s.blinded.duplicate()
	charges = s.charges.duplicate(true)
	changed.emit()


func send_state_to(id: int) -> void:
	if m.is_host() and Net.online and id != m.me():
		_recv_state.rpc_id(id, {"shaken": shaken, "blinded": blinded, "charges": charges})
