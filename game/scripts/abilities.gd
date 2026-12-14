class_name Abilities
extends Node
## Character abilities (milestones 6 and 11), following
## docs/ABILITIES_COMPARISON_v0.1.md (owner decision 2026-12-11) and the "ghost
## takes a face" rule (docs/characters/00_ENSEMBLE_OVERVIEW.md §6).
##
## Each face has one passive and three active options. Before a match every
## player picks one of the three (in the village, Q; stored as "opt" in
## Net.players). The active ability is on Q.
##
## A ghost wearing a face uses that face's ability (only in its face, not in
## ghost form). Abilities that make private information (notes, toasts) are the
## same for a ghost: it simply lies about the result. Abilities whose effect
## everyone can check have a fake version for a ghost: May Thu's kit and
## Steady hands, Daw Khin Mya's Calming presence and Su Lae's Jam do nothing,
## Zaw's Shortcut slows instead of speeding up, and Htet's developed photo
## shows a dark shape behind someone.
##
## "Shaken" (GAMEPLAY_RULES.md): 20 s after breaking free or seeing a catch
## nearby. Struggling is weaker, a rescue takes two presses, the light flickers.
## It never shows anyone's team.
##
## Like the match, everything is decided on the host; clients send requests.

signal changed
signal note_added(text: Variant)

## Per face: the passive and the three active options (one per match).
## uses: -1 = unlimited; per: "match" or "night" (uses come back each night).
const INFO := {
	"htet": {
		"passive": "Field notes: catches you see are written down with the time and place.",
		"options": [
			{"key": "flash", "name": "Flash", "uses": 1, "per": "match", "cooldown": 0.0, "icon": "ability_htet_flash",
				"desc": "A bright camera flash: frees anyone being held near you (you too) and blinds a ghost close by for 3 s. Once per match."},
			{"key": "before_after", "name": "Before & After", "uses": 2, "per": "night", "cooldown": 5.0, "icon": "ability_htet_before_after",
				"desc": "Take a photo of the place you stand. Come back later and take the second: your notes say who came, who left, and what marks appeared. One pair a night."},
			{"key": "develop", "name": "Develop", "uses": 1, "per": "match", "cooldown": 0.0, "icon": "ability_htet_develop",
				"desc": "At night, take one photo of who is around you. In the day, develop it: everyone sees who was in it. Develop once per match."},
		],
	},
	"may_thu": {
		"passive": "Triage awareness: the player list shows who is shaken, being taken or lost.",
		"options": [
			{"key": "kit", "name": "First-aid kit", "uses": 1, "per": "match", "cooldown": 0.0, "icon": "ability_may_thu_first_aid_kit",
				"desc": "Patch up the nearest traveler (or yourself): the next catch attempt on them fails. Once per match, day or night."},
			{"key": "steady", "name": "Steady hands", "uses": 2, "per": "match", "cooldown": 0.0, "icon": "ability_may_thu_steady_hands",
				"desc": "Pull a held traveler free from further away, even when you are shaken. They don't get shaken. Twice per match."},
			{"key": "calm", "name": "Calm", "uses": -1, "per": "", "cooldown": 25.0, "icon": "ability_may_thu_calm",
				"desc": "Calm the nearest shaken traveler (or yourself): the shaking stops at once."},
		],
	},
	"zaw": {
		"passive": "Route sense: you always know which way the next locations are.",
		"options": [
			{"key": "second_wind", "name": "Second wind", "uses": 1, "per": "night", "cooldown": 0.0, "icon": "ability_zaw_second_wind",
				"desc": "A 4 s sprint, much faster than running. Once per night."},
			{"key": "shortcut", "name": "Shortcut", "uses": 1, "per": "night", "cooldown": 0.0, "icon": "ability_zaw_shortcut",
				"desc": "For 15 s you leave chalk marks where you walk. Anyone walking along them moves faster, for a while. Once per night."},
			{"key": "headlights", "name": "Headlights", "uses": 1, "per": "night", "cooldown": 0.0, "icon": "ability_zaw_headlights",
				"desc": "Thura's torch blazes ahead of you for 4 s. A ghost caught in the beam is slowed and seen by all, and lets go of anyone it holds. Once per night."},
		],
	},
	"su_lae": {
		"passive": "Quick fix: faster repairs (the van and the loudspeaker).",
		"options": [
			{"key": "sweep", "name": "Signal sweep", "uses": -1, "per": "", "cooldown": 45.0, "icon": "ability_su_lae_signal_sweep",
				"desc": "Detect interference: the direction of the latest transformation or catch attempt nearby (last 60 s)."},
			{"key": "restore", "name": "Restore", "uses": 1, "per": "night", "cooldown": 0.0, "icon": "ability_su_lae_restore",
				"desc": "Bring a light back: on a dark night, the nearest village lamp burns for 90 s. Otherwise your own light reaches further for 90 s. Once per night."},
			{"key": "jam", "name": "Jam", "uses": 1, "per": "night", "cooldown": 0.0, "icon": "ability_su_lae_jam",
				"desc": "Wedge a jammer where you stand: for 30 s nothing can change form near it, and a ghost near it moves slower. Once per night."},
		],
	},
	"daw_khin_mya": {
		"passive": "Old script: copies the record page faster, and reads the exact time of a trace.",
		"options": [
			{"key": "listen", "name": "Listen", "uses": -1, "per": "", "cooldown": 30.0, "icon": "ability_daw_khin_mya_listen",
				"desc": "Listen to the dark: the direction of the nearest footsteps or whispers."},
			{"key": "recall", "name": "Recall", "uses": -1, "per": "", "cooldown": 45.0, "icon": "ability_daw_khin_mya_recall",
				"desc": "The place remembers: who stood near here a minute ago. It goes into your notes."},
			{"key": "calming", "name": "Calming presence", "uses": -1, "per": "", "cooldown": 50.0, "icon": "ability_daw_khin_mya_calming_presence",
				"desc": "For 20 s, travelers near you stop shaking, can't be shaken, and struggle harder."},
		],
	},
	"kaung": {
		"passive": "Light feet: Listen can't hear you walking (running still can be heard).",
		"options": [
			{"key": "ring", "name": "Ringtone", "uses": -1, "per": "", "cooldown": 40.0, "icon": "ability_kaung_ringtone",
				"desc": "Make your phone ring a little way ahead of you for 8 s. Everyone nearby hears it."},
			{"key": "vault", "name": "Vault", "uses": -1, "per": "", "cooldown": 20.0, "icon": "ability_kaung_vault",
				"desc": "Jump over the fence, wall or roof edge in front of you, if there is open ground behind it."},
			{"key": "duck", "name": "Duck", "uses": -1, "per": "", "cooldown": 30.0, "icon": "ability_kaung_duck",
				"desc": "Drop low and hide for up to 12 s: your light goes out and others only see you up close. Q again to stand up."},
		],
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
# milestone 11
const PHOTO_RANGE := 380.0        # who is "in" a photo
const PHOTO_RETURN := 250.0       # the After photo must be taken this close to the Before
const STEADY_RANGE := 220.0
const CALM_RANGE := 150.0
const TRAIL_TIME := 15.0          # Shortcut: how long Zaw leaves marks
const TRAIL_LIFE := 45.0          # how long a mark lasts
const TRAIL_SPEED := 1.35         # on the marks (a ghost-Zaw's marks: 0.8)
const TRAIL_SLOW := 0.8
const TRAIL_NEAR := 40.0
const BEAM_TIME := 4.0
const BEAM_RANGE := 420.0
const BEAM_ANGLE := 0.6           # radians either side
const RESTORE_TIME := 90.0
const RESTORE_LAMP_RANGE := 320.0
const JAM_TIME := 30.0
const JAM_RANGE := 260.0
const JAM_SLOW := 0.75
const RECALL_AGO := 60.0
const RECALL_RANGE := 250.0
const CALMING_TIME := 20.0
const CALMING_RANGE := 220.0
const VAULT_DISTANCES := [170.0, 150.0, 130.0, 110.0]
const DUCK_TIME := 12.0
const DUCK_SEEN := 70.0

var m: Match
var village: Node

# --- public state (the same on every computer) ---
var shaken := {}       # peer id -> seconds left
var blinded := {}      # peer id -> seconds left (Flash on a ghost)
var charges := {}      # peer id -> [uses left (-1 = unlimited), cooldown left]
var stage := {}        # peer id -> 1: Before photo taken / a photo to develop (milestone 11)
var slowed := {}       # peer id -> seconds left (a ghost in the headlights)
var revealed := {}     # peer id -> seconds left (seen by everyone: in the headlights)
var ducking := {}      # peer id -> seconds left (Kaung's Duck)
var bright := {}       # peer id -> seconds left (Su Lae's Restore on her own light)

# --- private ---
var notes: Array = []     # notes (Htet's field notes, searches, photos, Recall)
# Client side: chalk marks [{pos, until, fast}] and jammers [{pos, until, real}],
# times in this computer's seconds.
var trail: Array = []
var jams: Array = []

# --- host only ---
var _protected := {}   # peer id -> true: the next catch attempt fails
var _events: Array = []   # interference: {"pos", "time", "by"}
var _forms := {}       # peer id -> last seen ghost_form (to spot transformations)
var _rescue_try := {}  # shaken rescuers who pressed once during this hold
var _push_t := 0.0
var _before := {}      # Htet: peer id -> {pos, at, frame}
var _photo := {}       # Htet: peer id -> the night's photo, to develop
var _shot_night := {}  # Htet: peer id -> night of the last Develop photo
var _trailing := {}    # Zaw: peer id -> {until, last, fast}
var _beams := {}       # Zaw: peer id -> seconds left
var _calming := {}     # Daw Khin Mya: peer id -> seconds left (real ones only)
var _lamps_on := {}    # lamp index -> seconds left (Restore on a dark night)
var _history: Array = []    # [{t, pos: {id: [pos, ghost_form]}}], one a second
var _hist_t := 0.0
var _no_shake := 0     # Steady hands: the target of the hold just broken isn't shaken


## The face's active option `opt` (0–2), with the passive added.
static func info_for(char_id: String, opt := 0) -> Dictionary:
	var c: Dictionary = INFO.get(char_id, {})
	if c.is_empty():
		return {}
	var o: Dictionary = c.options[clampi(opt, 0, c.options.size() - 1)].duplicate()
	o["passive"] = c.passive
	return o


func char_of(id: int) -> String:
	return Net.players.get(id, {}).get("char", "")


func opt_of(id: int) -> int:
	return int(Net.players.get(id, {}).get("opt", 0))


## The ability this player picked for the match.
func ability_of(id: int) -> Dictionary:
	return info_for(char_of(id), opt_of(id))


func key_of(id: int) -> String:
	return ability_of(id).get("key", "")


func is_shaken(id: int) -> bool:
	return shaken.get(id, 0.0) > 0.0


func is_blinded(id: int) -> bool:
	return blinded.get(id, 0.0) > 0.0


func is_slowed(id: int) -> bool:
	return slowed.get(id, 0.0) > 0.0


func is_revealed(id: int) -> bool:
	return revealed.get(id, 0.0) > 0.0


func is_ducking(id: int) -> bool:
	return ducking.get(id, 0.0) > 0.0


func is_bright(id: int) -> bool:
	return bright.get(id, 0.0) > 0.0


## Client: whether a working jammer covers this point (no changing form there).
func jammed_at(pos: Vector2) -> bool:
	var now := _now()
	for j in jams:
		if j.real and j.until > now and (j.pos as Vector2).distance_to(pos) <= JAM_RANGE:
			return true
	return false


## Client: the speed factor for my own traveler (chalk marks, jammers, headlights).
func speed_factor(id: int, pos: Vector2, ghost_form: bool) -> float:
	var k := 1.0
	var now := _now()
	for t in trail:
		if t.until > now and (t.pos as Vector2).distance_to(pos) <= TRAIL_NEAR:
			k = TRAIL_SPEED if t.fast else TRAIL_SLOW
			break
	if ghost_form:
		if jammed_at(pos):
			k *= JAM_SLOW
		if is_slowed(id):
			k *= 0.5
	return k


## The ability line under the icon (a Lang message).
func charge_text(id: int) -> Variant:
	var info := ability_of(id)
	if info.is_empty():
		return ""
	if is_ducking(id):
		return ["Hiding ({0} s). Q: stand up", ceili(ducking[id])]
	var c: Array = charges.get(id, [info.uses, 0.0])
	if c[1] > 0.0:
		return ["{0} in {1} s", "#" + info.name, ceili(c[1])]
	if c[0] == 0:
		return ["{0}: used tonight", "#" + info.name] if info.per == "night" else ["{0}: used", "#" + info.name]
	if info.key == "before_after" and stage.get(id, 0) == 1:
		return "Q: the After photo (go back to the same place)"
	if info.key == "develop":
		if m.phase == Match.Phase.DAY:
			return "Q: develop the photo (everyone sees it)" if stage.get(id, 0) == 1 else "Develop: no photo to develop"
		return "Q: take tonight's photo"
	return ["Q: {0} (1 left)", "#" + info.name] if c[0] == 1 else ["Q: {0}", "#" + info.name]


## 0 = ready, 1 = just used (for the cooldown mask over the icon).
func cooldown_fraction(id: int) -> float:
	var info := ability_of(id)
	var c: Array = charges.get(id, [info.get("uses", -1), 0.0])
	if c[0] == 0:
		return 1.0
	return clampf(c[1] / maxf(1.0, info.get("cooldown", 1.0)), 0.0, 1.0)


func _process(delta: float) -> void:
	for d in [shaken, blinded, slowed, revealed, ducking, bright]:
		for id in d.keys():
			d[id] = d[id] - delta
			if d[id] <= 0.0:
				d.erase(id)
	for id in charges:
		charges[id][1] = maxf(0.0, charges[id][1] - delta)
	var now := _now()
	trail = trail.filter(func(t): return t.until > now)
	jams = jams.filter(func(j): return j.until > now)
	if not m.is_host() or not m.running():
		return
	_watch_transformations()
	_record_history(delta)
	var fast := _host_timers(delta)
	_push_t += delta
	if _push_t > (0.25 if fast else 2.0):        # re-sync timers now and then
		_push_t = 0.0
		_push()


# --- host: match hooks (called by match.gd) -------------------------------------------

func reset(ids: Array) -> void:
	for d in [shaken, blinded, charges, stage, slowed, revealed, ducking, bright, _protected, _forms,
			_rescue_try, _before, _photo, _shot_night, _trailing, _beams, _calming, _lamps_on]:
		d.clear()
	_events.clear()
	_history.clear()
	for id in ids:
		var info := ability_of(id)
		charges[id] = [info.get("uses", -1), 0.0]
		print("MATCH ability pick: %s has %s" % [m.player_name(id), info.get("name", "-")])
	_clear_notes.rpc()
	_push()


func on_night() -> void:
	for id in charges:
		var info := ability_of(id)
		if info.get("per", "") == "night":
			charges[id][0] = info.uses
	for id in stage.keys():        # an unfinished Before photo doesn't carry over
		if key_of(id) == "before_after":
			stage.erase(id)
	_before.clear()
	_events.clear()
	_history.clear()
	_push()


func on_day() -> void:
	for d in [shaken, blinded, slowed, revealed, ducking, bright, _trailing, _beams, _calming]:
		d.clear()
	for i in _lamps_on:
		village.set_lamp.rpc(i, false)
	_lamps_on.clear()
	_push()


## The next catch attempt on a kit-protected traveler fails.
func use_protection(target: int) -> bool:
	if _protected.has(target):
		_protected.erase(target)
		return true
	return false


func on_catch_attempt(ghost: int, target: int) -> void:
	_rescue_try.clear()
	ducking.erase(target)          # grabbed out of hiding
	var pos: Vector2 = village.player_pos(target)
	_events.append({"pos": village.player_pos(ghost), "time": _now(), "by": ghost})
	_note_witnesses(pos, ["{0} was grabbed by something", m.player_name(target)], [ghost, target])


func on_hold_broken(target: int) -> void:
	_rescue_try.clear()
	if _no_shake == target:
		_no_shake = 0
	else:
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
	var k := 0.7 if is_shaken(id) else 1.0
	if _calmed(village.player_pos(id)):
		k *= 1.3
	return k


func _shake(id: int) -> void:
	if not m.is_alive(id) or _calmed(village.player_pos(id)):
		return
	shaken[id] = SHAKEN_TIME
	m._toast_to(id, "You are shaken: your hands tremble and your light flickers for a while.")


## Host: whether a (real) Calming presence covers this point.
func _calmed(pos: Vector2) -> bool:
	for id in _calming:
		if village.player_pos(id).distance_to(pos) <= CALMING_RANGE:
			return true
	return false


func _watch_transformations() -> void:
	for id in m.living():
		var f: bool = village.is_ghost_form(id)
		if _forms.has(id) and _forms[id] != f:
			ducking.erase(id)
			_events.append({"pos": village.player_pos(id), "time": _now(), "by": id})
			if m.objectives:
				m.objectives.add_trace(village.player_pos(id), "transform")
		_forms[id] = f


## Recall: where everyone was, once a second, for the last two minutes.
func _record_history(delta: float) -> void:
	if m.phase != Match.Phase.NIGHT:
		return
	_hist_t += delta
	if _hist_t < 1.0:
		return
	_hist_t = 0.0
	var snap := {}
	for id in m.living():
		snap[id] = [village.player_pos(id), village.is_ghost_form(id)]
	_history.append({"t": _now(), "pos": snap})
	while _history.size() > 130:
		_history.pop_front()


## Host: timed effects. Returns true while something needs quick syncing.
func _host_timers(delta: float) -> bool:
	var busy := false
	# Zaw's chalk marks
	for id in _trailing.keys():
		var t: Dictionary = _trailing[id]
		t.until -= delta
		if t.until <= 0.0 or not m.is_alive(id):
			_trailing.erase(id)
			continue
		var p: Vector2 = village.player_pos(id)
		if p.distance_to(t.last) >= 28.0:
			t.last = p
			_trail_mark.rpc(p, t.fast)
	# Zaw's headlights
	for id in _beams.keys():
		_beams[id] -= delta
		if _beams[id] <= 0.0 or not m.is_alive(id):
			_beams.erase(id)
			continue
		busy = true
		var node := village._node(id) as Player
		if node == null:
			continue
		var origin: Vector2 = node.sync_pos
		var dir := _facing_vec(node.facing)
		for g in m.living():
			if g == id or not village.is_ghost_form(g):
				continue
			var off: Vector2 = village.player_pos(g) - origin
			if off.length() <= BEAM_RANGE and absf(dir.angle_to(off)) <= BEAM_ANGLE:
				if not is_slowed(g):
					print("MATCH headlights: %s catches %s in the beam" % [m.player_name(id), m.player_name(g)])
					m._toast_to(g, "A blinding beam! You are caught in the light.")
				slowed[g] = 0.4
				revealed[g] = 0.4
				if not m.hold.is_empty() and m.hold.ghost == g:
					m._break_hold(["Headlights! {0} is free.", m.player_name(m.hold.target)])
	# Daw Khin Mya's Calming presence
	for id in _calming.keys():
		_calming[id] -= delta
		if _calming[id] <= 0.0 or not m.is_alive(id):
			_calming.erase(id)
	# Su Lae's restored lamps
	for i in _lamps_on.keys():
		_lamps_on[i] -= delta
		if _lamps_on[i] <= 0.0:
			_lamps_on.erase(i)
			if m.objectives and m.objectives.dark_tonight:
				village.set_lamp.rpc(i, false)
	return busy or not ducking.is_empty()


## A note for one player (their day notes panel). Used by searching (milestone 10).
func add_note(id: int, text: Variant) -> void:
	if "--log-toasts" in OS.get_cmdline_user_args():     # testing only: shows secrets
		print("MATCH note to %s: %s" % [m.player_name(id), Lang.english(text)])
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
		add_note(id, ["Night {0}, {1} in · {2}: {3}.", m.night_no, _clock(), "#" + village.location_name(pos), what])


func _now() -> float:
	return Time.get_ticks_msec() / 1000.0


## How far into the night, as m:ss.
func _clock() -> String:
	var elapsed: float = m.durations.get(Match.Phase.NIGHT, 180.0) - m.time_left
	return "%d:%02d" % [int(elapsed) / 60, int(elapsed) % 60]


static func _facing_vec(facing: String) -> Vector2:
	return {"up": Vector2.UP, "down": Vector2.DOWN, "left": Vector2.LEFT, "right": Vector2.RIGHT}.get(facing, Vector2.DOWN)


# --- using an ability -----------------------------------------------------------------

## Owner: asks the host to use this face's ability. `tell` = whether the
## face's small habit plays (always for travelers; a ghost may skip it).
@rpc("any_peer", "call_local", "reliable")
func request_use(tell: bool) -> void:
	if not m.is_host():
		return
	var who := m._sender()
	var info := ability_of(who)
	if is_ducking(who):              # Q again: stand up
		ducking.erase(who)
		_push()
		return
	var problem: Variant = _use_problem(who, info)
	if not (problem is String and problem.is_empty()):
		m._toast_to(who, problem)
		return
	var ghost: bool = m._roles.get(who, "") == "ghost"
	if not ghost:
		tell = true
	var pos: Vector2 = village.player_pos(who)
	if char_of(who) == "zaw" and tell:     # Zaw taps twice on the nearest surface first
		_fx.rpc("taps", pos, who)
	var used: bool = _use(info.key, who, pos, ghost, tell)
	if used:
		var c: Array = charges[who]
		if c[0] > 0:
			c[0] -= 1
		c[1] = info.cooldown
		print("MATCH ability: %s uses %s%s" % [m.player_name(who), info.name, " (ghost)" if ghost else ""])
	_push()


## Runs the ability. Returns false when nothing happened (no charge is used).
func _use(key: String, who: int, pos: Vector2, ghost: bool, tell: bool) -> bool:
	match key:
		"flash":
			_flash(who, pos)
			_film(who, pos, tell)
		"before_after": return _before_after(who, pos, tell)
		"develop": return _develop(who, pos, ghost, tell)
		"kit":
			_fx.rpc("ab_maythu_steady_hands_revive", pos, who)
			_kit(who, pos, ghost)
		"steady": return _steady(who, pos, ghost)
		"calm": return _calm(who, pos)
		"second_wind": _second_wind(who)
		"shortcut":
			_fx.rpc("ab_zaw_torch_click_on", pos, who)
			_trailing[who] = {"until": TRAIL_TIME, "last": Vector2(INF, INF), "fast": not ghost}
			m._toast_to(who, "You mark the way with chalk as you walk (15 s).")
		"headlights":
			_beams[who] = BEAM_TIME
			_fx.rpc("headlights", pos, who)
		"sweep":
			_fx.rpc("ab_sulae_signal_sweep", pos, who)
			_sweep(who, pos)
		"restore": return _restore(who, pos)
		"jam":
			_fx.rpc("ab_sulae_jam_wedge", pos, who)
			_jam_zone.rpc(pos, not ghost, JAM_TIME)
			m._toast_to(who, "You wedge the jammer in place. It hums for 30 s.")
		"listen":
			_fx.rpc("ab_dkm_listen_swell", pos, who)
			_listen(who, pos)
		"recall": return _recall(who, pos)
		"calming": _calming_presence(who, pos, ghost)
		"ring": _ring(who, pos)
		"vault": return _vault(who, pos)
		"duck":
			ducking[who] = DUCK_TIME
			_fx.rpc("ab_kaung_duck_hide", pos, who)
		_:
			return false
	return true


func _use_problem(who: int, info: Dictionary) -> Variant:
	if info.is_empty():
		return "This face has no ability."
	if not m.running() or not m.is_alive(who):
		return "Not now."
	if village.is_ghost_form(who):
		return "In ghost form you have no face, and no face's tricks."
	var day_ok: bool = info.key == "kit" or info.key == "develop"
	if m.phase != Match.Phase.NIGHT and not (day_ok and m.phase == Match.Phase.DAY):
		return ["{0} only works at night.", "#" + info.name]
	if not m.hold.is_empty() and m.hold.target == who and info.key != "flash":
		return "Not while something has hold of you!"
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


## Htet's habit: the camera needs its film wound on after a shot. A ghost
## wearing his face skips it (unless it copies the habit).
func _film(who: int, pos: Vector2, tell: bool) -> void:
	if tell:
		get_tree().create_timer(1.2).timeout.connect(func(): _fx.rpc("film", village.player_pos(who), who))


## Who is in a photo taken at `pos` (not the photographer).
func _frame(who: int, pos: Vector2) -> Dictionary:
	var people := []
	var shapes := []
	for id in m.living():
		if id == who:
			continue
		var p: Vector2 = village.player_pos(id)
		if p.distance_to(pos) > PHOTO_RANGE:
			continue
		if village.is_ghost_form(id):
			shapes.append(p)
		else:
			people.append(id)
	var marks: int = m.objectives.traces_near(pos, PHOTO_RANGE) if m.objectives else 0
	return {"people": people, "shapes": shapes, "marks": marks}


## A list of names as one message argument ("Aye, Bo and Chit").
func _names(ids: Array) -> Variant:
	var names: Array = ids.map(func(id): return m.player_name(id))
	if names.is_empty():
		return "#nobody"
	if names.size() == 1:
		return names[0]
	return ["{0} and {1}", ", ".join(PackedStringArray(names.slice(0, names.size() - 1))), names[-1]]


func _before_after(who: int, pos: Vector2, tell: bool) -> bool:
	_fx.rpc("ab_htet_camera_shutter", pos, who)
	_film(who, pos, tell)
	if stage.get(who, 0) != 1:
		_before[who] = {"pos": pos, "at": _clock(), "frame": _frame(who, pos)}
		stage[who] = 1
		m._toast_to(who, ["Before photo taken at the {0}. Come back later for the After photo.", "#" + village.location_name(pos)])
		return true
	var b: Dictionary = _before[who]
	if (b.pos as Vector2).distance_to(pos) > PHOTO_RETURN:
		m._toast_to(who, ["Go back to where you took the Before photo ({0}).", "#" + village.location_name(b.pos)])
		return false
	stage.erase(who)
	_before.erase(who)
	var now := _frame(who, pos)
	var came: Array = now.people.filter(func(id): return not (id in b.frame.people))
	var left: Array = b.frame.people.filter(func(id): return not (id in now.people))
	var parts := []
	if not came.is_empty():
		parts.append(["came: {0}", _names(came)])
	if not left.is_empty():
		parts.append(["left: {0}", _names(left)])
	if not now.shapes.is_empty() and b.frame.shapes.is_empty():
		parts.append("#a dark shape in the After photo")
	var marks: int = now.marks - b.frame.marks
	if marks > 0:
		parts.append(["new marks on the ground: {0}", marks])
	if parts.is_empty():
		parts.append("#nothing changed")
	var fmt := "; ".join(PackedStringArray(range(parts.size()).map(func(i): return "{%d}" % i)))
	var change := [fmt]
	change.append_array(parts)
	add_note(who, ["Before & After, night {0}, {1}, {2} to {3}: {4}.", m.night_no, "#" + village.location_name(pos),
		b.at, _clock(), change])
	return true


func _develop(who: int, pos: Vector2, ghost: bool, tell: bool) -> bool:
	if m.phase == Match.Phase.NIGHT:
		if _shot_night.get(who, -1) == m.night_no:
			m._toast_to(who, "You already took tonight's photo.")
			return false
		_shot_night[who] = m.night_no
		_fx.rpc("ab_htet_camera_shutter", pos, who)
		_film(who, pos, tell)
		var f := _frame(who, pos)
		var behind := []          # a dark shape right behind someone
		for s in f.shapes:
			var best := 0
			var best_d := 130.0
			for id in f.people:
				var d: float = village.player_pos(id).distance_to(s)
				if d < best_d:
					best_d = d
					best = id
			behind.append(best)
		if ghost and behind.is_empty():
			# A ghost's photo shows a dark shape behind whoever is closest.
			var best := 0
			var best_d := INF
			for id in f.people:
				var d: float = village.player_pos(id).distance_to(pos)
				if d < best_d:
					best_d = d
					best = id
			behind.append(best)
		_photo[who] = {"night": m.night_no, "at": _clock(), "loc": village.location_name(pos),
			"people": f.people, "behind": behind}
		stage[who] = 1
		m._toast_to(who, "Photo taken. In the day, press Q to develop it for everyone.")
		return false          # taking the photo doesn't use the Develop charge
	if stage.get(who, 0) != 1 or not _photo.has(who):
		m._toast_to(who, "You have no photo to develop. Take one at night (Q).")
		return false
	var ph: Dictionary = _photo[who]
	_photo.erase(who)
	stage.erase(who)
	var parts := [_names(ph.people)]
	for b in ph.behind:
		parts.append(["a dark shape right behind {0}", m.player_name(b)] if b != 0 else "#a dark shape")
	var fmt := ", ".join(PackedStringArray(range(parts.size()).map(func(i): return "{%d}" % i)))
	var content := [fmt]
	content.append_array(parts)
	var text := ["{0}'s photo, night {1}, {2} in, {3}: {4}.", m.player_name(who), ph.night, ph.at, "#" + ph.loc, content]
	print("MATCH photo developed: " + Lang.english(text))
	for id in Net.players:
		m._toast_to(id, text)
		add_note(id, text)
	_fx.rpc("ab_htet_film_advance", pos, who)
	return true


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


func _steady(who: int, pos: Vector2, ghost: bool) -> bool:
	var h: Dictionary = m.hold
	if h.is_empty() or h.target == who or village.player_pos(h.target).distance_to(pos) > STEADY_RANGE:
		m._toast_to(who, "No one is being held near you.")
		return false
	_fx.rpc("ab_maythu_steady_hands_revive", pos, who)
	if ghost:             # a ghost wearing May Thu's face only pretends
		m._toast_to(who, ["You reach for {0}... (nothing happens)", m.player_name(h.target)])
		return true
	_no_shake = h.target
	m._break_hold(["Steady hands! {0} pulls {1} free.", m.player_name(who), m.player_name(h.target)])
	return true


func _calm(who: int, pos: Vector2) -> bool:
	var target := 0
	var best := CALM_RANGE
	for id in m.living():
		if not is_shaken(id) or village.is_ghost_form(id):
			continue
		var d: float = 0.0 if id == who else village.player_pos(id).distance_to(pos)
		if d <= best:
			best = d
			target = id
	if target == 0:
		m._toast_to(who, "No one near you is shaken.")
		return false
	shaken.erase(target)
	_fx.rpc("ab_maythu_steady_hands_revive", pos, who)
	if target == who:
		m._toast_to(who, "You breathe slowly. Your hands stop shaking.")
	else:
		m._toast_to(who, ["You calm {0} down.", m.player_name(target)])
		m._toast_to(target, ["{0} calms you down. Your hands stop shaking.", m.player_name(who)])
	return true


func _second_wind(who: int) -> void:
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


func _restore(who: int, pos: Vector2) -> bool:
	if m.objectives and m.objectives.dark_tonight:
		var i: int = village.nearest_lamp(pos, RESTORE_LAMP_RANGE)
		if i < 0:
			m._toast_to(who, "No village lamp close enough to bring back. Stand near one.")
			return false
		_lamps_on[i] = RESTORE_TIME
		village.set_lamp.rpc(i, true)
		_fx.rpc("ab_sulae_restore_power", pos, who)
		m._toast_to(who, "You bring the lamp back to life. It will burn for 90 s.")
		return true
	bright[who] = RESTORE_TIME
	_fx.rpc("ab_sulae_restore_power", pos, who)
	m._toast_to(who, "You fix up your own light. It reaches further for 90 s.")
	return true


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


func _recall(who: int, pos: Vector2) -> bool:
	if _history.is_empty():
		m._toast_to(who, "The night is too young. The place remembers nothing yet.")
		return false
	var want := _now() - RECALL_AGO
	var snap: Dictionary = _history[0]
	for h in _history:
		if h.t <= want:
			snap = h
	var ago := int(_now() - snap.t)
	var people := []
	var shapes := 0
	for id in snap.pos:
		if id == who:
			continue
		var e: Array = snap.pos[id]
		if (e[0] as Vector2).distance_to(pos) > RECALL_RANGE:
			continue
		if e[1]:
			shapes += 1
		else:
			people.append(id)
	_fx.rpc("ab_dkm_recall_shimmer", pos, who)
	var what: Variant = _names(people)
	if shapes > 0:
		what = ["{0}, and something cold", what]
	add_note(who, ["Recall, night {0}, {1}: {2} s earlier, {3} stood here.", m.night_no, "#" + village.location_name(pos), ago, what])
	return true


func _calming_presence(who: int, pos: Vector2, ghost: bool) -> void:
	_fx.rpc("aura", pos, who)
	if ghost:             # a ghost wearing her face only pretends
		return
	_calming[who] = CALMING_TIME
	for id in m.living():
		if is_shaken(id) and village.player_pos(id).distance_to(pos) <= CALMING_RANGE:
			shaken.erase(id)
			if id != who:
				m._toast_to(id, ["{0}'s calm voice steadies you.", m.player_name(who)])
	m._toast_to(who, "You speak softly. Those near you grow calm (20 s).")


func _ring(who: int, pos: Vector2) -> void:
	var p := village._node(who) as Player
	var dir := _facing_vec(p.facing) if p else Vector2.DOWN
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


func _vault(who: int, pos: Vector2) -> bool:
	var p := village._node(who) as Player
	if p == null:
		return false
	var dir := _facing_vec(p.facing)
	for d in VAULT_DISTANCES:
		var to: Vector2 = pos + dir * d
		if village.open_ground(to):
			_fx.rpc("ab_kaung_vault_whoosh", pos, who)
			if who == m.me():
				_recv_vault(to)
			else:
				_recv_vault.rpc_id(who, to)
			return true
	m._toast_to(who, "Nowhere to land that way.")
	return false


## A direction word, as a message argument.
static func _compass(v: Vector2) -> String:
	var names := ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"]
	return "#" + names[wrapi(roundi(v.angle() / (PI / 4.0)), 0, 8)]


# --- client side ------------------------------------------------------------------------

@rpc("authority", "reliable")
func _recv_sprint(seconds: float) -> void:
	if village.player:
		village.player.boost_t = seconds


@rpc("authority", "reliable")
func _recv_vault(to: Vector2) -> void:
	if village.player:
		village.player.vault_to(to)


@rpc("authority", "call_local", "reliable")
func _fx(kind: String, pos: Vector2, who: int) -> void:
	village.show_fx(kind, pos, who)


## Zaw's Shortcut: one chalk mark (everyone draws it; `fast` false = a ghost's).
@rpc("authority", "call_local", "reliable")
func _trail_mark(pos: Vector2, fast: bool) -> void:
	trail.append({"pos": pos, "until": _now() + TRAIL_LIFE, "fast": fast})
	village.show_mark(pos, TRAIL_LIFE)


## Su Lae's jammer (a ghost's is `real` false: it hums, but does nothing).
@rpc("authority", "call_local", "reliable")
func _jam_zone(pos: Vector2, real: bool, seconds: float) -> void:
	jams.append({"pos": pos, "until": _now() + seconds, "real": real})
	village.show_jammer(pos, seconds)


@rpc("authority", "reliable")
func _recv_note(text: Variant) -> void:
	notes.append(text)
	note_added.emit(text)


@rpc("authority", "call_local", "reliable")
func _clear_notes() -> void:
	notes.clear()
	trail.clear()
	jams.clear()
	note_added.emit("")


func _state() -> Dictionary:
	return {"shaken": shaken, "blinded": blinded, "charges": charges, "stage": stage,
		"slowed": slowed, "revealed": revealed, "ducking": ducking, "bright": bright}


func _push() -> void:
	if Net.online:
		_recv_state.rpc(_state())
	else:
		_recv_state(_state())


@rpc("authority", "call_local", "reliable")
func _recv_state(s: Dictionary) -> void:
	shaken = s.shaken.duplicate()
	blinded = s.blinded.duplicate()
	charges = s.charges.duplicate(true)
	stage = s.get("stage", {}).duplicate()
	slowed = s.get("slowed", {}).duplicate()
	revealed = s.get("revealed", {}).duplicate()
	ducking = s.get("ducking", {}).duplicate()
	bright = s.get("bright", {}).duplicate()
	changed.emit()


func send_state_to(id: int) -> void:
	if m.is_host() and Net.online and id != m.me():
		_recv_state.rpc_id(id, _state())
