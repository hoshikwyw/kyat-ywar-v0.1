class_name MatchUI
extends CanvasLayer
## On-screen match information: phase and timer, banner, private messages,
## the catch meter, key hints, the vote panel and the end-of-match roles.
## English only for now (Burmese needs a Myanmar font; not added yet).

var m: Match
var phase_label: Label
var banner_label: Label
var toast_label: Label
var hint_label: Label
var role_label: Label
var hold_bar: ProgressBar
var hold_label: Label
var vote_panel: PanelContainer
var vote_box: VBoxContainer
var end_label: Label
var _toast_t := 0.0
var _vote_key := ""
var ab: Abilities
var ability_label: Label
var notes_panel: PanelContainer
var notes_label: Label
var white: ColorRect


func setup(match_node: Match, abilities: Abilities) -> void:
	m = match_node
	ab = abilities
	m.changed.connect(_refresh)
	m.toast.connect(show_toast)
	ab.note_added.connect(_on_note)


func _ready() -> void:
	layer = 10
	phase_label = _label(22, Vector2(0, 10), Control.PRESET_CENTER_TOP)
	role_label = _label(14, Vector2(0, 42), Control.PRESET_CENTER_TOP, Color(0.85, 0.8, 0.7))
	banner_label = _label(20, Vector2(0, 120), Control.PRESET_CENTER_TOP)
	banner_label.custom_minimum_size = Vector2(820, 0)
	banner_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	toast_label = _label(17, Vector2(0, -150), Control.PRESET_CENTER_BOTTOM, Color(1, 0.85, 0.55))
	toast_label.custom_minimum_size = Vector2(760, 0)
	toast_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	hint_label = _label(15, Vector2(0, -40), Control.PRESET_CENTER_BOTTOM, Color(0.9, 0.9, 0.85))

	hold_bar = ProgressBar.new()
	hold_bar.set_anchors_preset(Control.PRESET_CENTER_BOTTOM)
	hold_bar.custom_minimum_size = Vector2(360, 18)
	hold_bar.position = Vector2(-180, -110)
	hold_bar.max_value = 1.0
	hold_bar.show_percentage = false
	hold_bar.visible = false
	add_child(hold_bar)
	hold_label = _label(15, Vector2(0, -135), Control.PRESET_CENTER_BOTTOM, Color(1, 0.6, 0.5))

	vote_panel = PanelContainer.new()
	vote_panel.add_theme_stylebox_override("panel", _panel_style())
	vote_panel.set_anchors_preset(Control.PRESET_CENTER)
	vote_panel.position = Vector2(-190, -150)
	vote_panel.custom_minimum_size = Vector2(380, 0)
	vote_panel.visible = false
	add_child(vote_panel)
	vote_box = VBoxContainer.new()
	vote_box.add_theme_constant_override("separation", 6)
	vote_panel.add_child(vote_box)

	end_label = _label(15, Vector2(0, 230), Control.PRESET_CENTER_TOP, Color(0.95, 0.9, 0.8))

	# Milestone 6: the ability line (bottom right), Htet's field notes, the flash.
	ability_label = Label.new()
	ability_label.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	ability_label.grow_horizontal = Control.GROW_DIRECTION_BEGIN
	ability_label.grow_vertical = Control.GROW_DIRECTION_BEGIN
	ability_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	ability_label.position += Vector2(-16, -16)
	ability_label.add_theme_font_size_override("font_size", 15)
	ability_label.add_theme_color_override("font_color", Color(0.75, 0.9, 1.0))
	ability_label.add_theme_color_override("font_outline_color", Color(0.04, 0.05, 0.08))
	ability_label.add_theme_constant_override("outline_size", 6)
	add_child(ability_label)

	notes_panel = PanelContainer.new()
	notes_panel.add_theme_stylebox_override("panel", _panel_style())
	notes_panel.position = Vector2(12, 110)
	notes_panel.custom_minimum_size = Vector2(330, 0)
	notes_panel.visible = false
	add_child(notes_panel)
	notes_label = _text("", 13)
	notes_label.custom_minimum_size = Vector2(300, 0)
	notes_panel.add_child(notes_label)

	white = ColorRect.new()
	white.set_anchors_preset(Control.PRESET_FULL_RECT)
	white.color = Color(1, 1, 0.97, 0.0)
	white.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(white)
	_refresh()


func show_toast(text: String) -> void:
	toast_label.text = text
	_toast_t = 7.0 + text.length() / 40.0     # long messages stay longer


## Htet's camera flash, seen up close.
func white_flash() -> void:
	white.color.a = 0.85
	create_tween().tween_property(white, "color:a", 0.0, 0.6)


func _on_note(text: String) -> void:
	if not text.is_empty():
		show_toast("Field notes: " + text)
	notes_label.text = "Field notes\n" + "\n".join(ab.notes)


func _update_ability() -> void:
	var me := m.me()
	var t := ""
	if m.running() and m.is_alive(me) and m.phase != Match.Phase.ROLES:
		var info := Abilities.info_for(ab.char_of(me))
		if not info.is_empty():
			t = ab.charge_text(me)
			if ab.is_shaken(me):
				t = "You are shaken (%d s)\n" % ceili(ab.shaken[me]) + t
			if ab.is_blinded(me):
				t = "Blinded!\n" + t
			if m.my_role == "ghost":
				t += "\nG: habits %s" % ("ON (you look real)" if _ghost_habits() else "OFF")
	ability_label.text = t
	notes_panel.visible = not ab.notes.is_empty() and m.running() \
		and (m.phase == Match.Phase.DAY or m.phase == Match.Phase.VOTE or m.phase == Match.Phase.RESULT)


func _ghost_habits() -> bool:
	var p := m.village.player as Player if m.village else null
	return p != null and p.tell_on


func _process(delta: float) -> void:
	_toast_t -= delta
	toast_label.modulate.a = clampf(_toast_t, 0.0, 1.0)
	if m == null:
		return
	if m.running():
		var mins := int(m.time_left) / 60
		var secs := int(m.time_left) % 60
		var what: String = Match.PHASE_NAMES[m.phase]
		if m.phase == Match.Phase.NIGHT:
			what = "Night %d" % m.night_no
		elif m.phase == Match.Phase.VOTE or m.phase == Match.Phase.RESULT:
			what = "Vote %d of %d" % [maxi(1, m.vote_no + (1 if m.phase == Match.Phase.VOTE else 0)), Match.MAX_VOTES]
		phase_label.text = "%s   %d:%02d" % [what, mins, secs]
	_update_hold()
	_update_hints()
	_update_ability()


func _refresh() -> void:
	if m == null:
		return
	if not m.running() and m.phase != Match.Phase.END:
		phase_label.text = ""
		banner_label.text = ""
	elif m.phase == Match.Phase.END:
		phase_label.text = "Match over"
	banner_label.text = m.banner
	var me := m.me()
	if m.my_role.is_empty() or m.phase == Match.Phase.LOBBY:
		role_label.text = ""
	else:
		role_label.text = ("You are the GHOST (wearing %s's face)" % m.face_name(me) if m.my_role == "ghost"
			else "You are a TRAVELER (%s)" % m.face_name(me)) + ("   ·   you are one of the lost" if not m.is_alive(me) and m.running() else "")
	_refresh_vote()
	_refresh_end()


func _update_hold() -> void:
	var h := m.hold
	if h.is_empty():
		hold_bar.visible = false
		hold_label.text = ""
		return
	var me := m.me()
	hold_bar.visible = true
	hold_bar.value = h.t / Match.HOLD_TIME
	if h.target == me:
		hold_label.text = "You are being taken! Mash SPACE  (struggle %d%%)" % int(h.struggle * 100)
	elif h.ghost == me:
		hold_label.text = "Holding %s..." % m.player_name(h.target)
	else:
		hold_label.text = "Someone is being taken nearby!"


func _update_hints() -> void:
	var me := m.me()
	var t := ""
	if not m.running():
		if Net.online and Net.is_host():
			t = "F5: start the match (%d players, need %d+)" % [Net.players.size(), Match.MIN_PLAYERS]
		elif Net.online:
			t = "Waiting for the host to start the match."
	elif not m.is_alive(me):
		t = "You are one of the lost.  Tab: watch another player.  Enter: talk with the lost."
	elif m.phase == Match.Phase.NIGHT:
		if m.my_role == "ghost":
			t = "T: transform    E: catch (in ghost form, next to a traveler)    Q: your face's ability"
		else:
			t = "Stay close to others.  E: pull a held traveler free.  Q: your ability"
	elif m.phase == Match.Phase.DAY:
		t = "Talk it over.  Enter: chat"
	elif m.phase == Match.Phase.VOTE:
		t = "Vote below.  Enter: chat"
	hint_label.text = t


func _refresh_vote() -> void:
	var me := m.me()
	var show := m.phase == Match.Phase.VOTE and m.is_alive(me)
	vote_panel.visible = show or (m.phase == Match.Phase.RESULT and not m.last_votes.is_empty())
	var key := "%d|%d|%s|%s" % [m.phase, m.vote_no, str(m.voted.keys()), str(m.last_votes)]
	if key == _vote_key:
		return
	_vote_key = key
	for c in vote_box.get_children():
		c.queue_free()
	if m.phase == Match.Phase.RESULT:
		vote_box.add_child(_text("How everyone voted:", 16))
		for voter in m.last_votes:
			var target: int = m.last_votes[voter]
			vote_box.add_child(_text("%s  →  %s" % [m.player_name(voter),
				"skip" if target == 0 else m.player_name(target)], 14))
		return
	if not show:
		return
	vote_box.add_child(_text("Who is the ghost?  (%d of %d have voted)" % [m.voted.size(), m.living().size()], 16))
	var done: bool = m.voted.has(me)
	for id in m.living():
		if id == me:
			continue
		var b := Button.new()
		b.text = "%s  (%s)" % [m.player_name(id), m.face_name(id)]
		b.disabled = done
		b.pressed.connect(func(): m.cast_vote.rpc_id(1, id))
		vote_box.add_child(b)
	var skip := Button.new()
	skip.text = "Skip"
	skip.disabled = done
	skip.pressed.connect(func(): m.cast_vote.rpc_id(1, 0))
	vote_box.add_child(skip)
	if done:
		vote_box.add_child(_text("Your vote is in. Votes are shown when everyone has voted.", 13))


func _refresh_end() -> void:
	if m.shown_roles.is_empty():
		end_label.text = ""
		return
	var lines := []
	if m.phase == Match.Phase.END:
		lines.append("Who was who:")
	for id in m.shown_roles:
		lines.append("%s (%s): %s%s" % [m.player_name(id), m.face_name(id),
			"the GHOST" if m.shown_roles[id] == "ghost" else "a traveler",
			"" if m.is_alive(id) or m.phase == Match.Phase.END else " · sent away"])
	end_label.text = "\n".join(lines) if m.phase == Match.Phase.END else ""


# --- helpers -----------------------------------------------------------------------------

func _label(size: int, pos: Vector2, preset: int, color := Color(1, 0.95, 0.85)) -> Label:
	var l := Label.new()
	l.set_anchors_preset(preset)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.grow_horizontal = Control.GROW_DIRECTION_BOTH
	l.position += pos
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.add_theme_color_override("font_outline_color", Color(0.06, 0.04, 0.03))
	l.add_theme_constant_override("outline_size", 6)
	add_child(l)
	return l


func _text(text: String, size: int) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", Color(0.95, 0.9, 0.8))
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	return l


func _panel_style() -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = Color(0.1, 0.08, 0.06, 0.92)
	s.border_color = Color(0.55, 0.42, 0.28)
	s.set_border_width_all(2)
	s.set_corner_radius_all(8)
	s.set_content_margin_all(14)
	return s
