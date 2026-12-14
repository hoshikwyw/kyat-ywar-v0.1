class_name MatchUI
extends CanvasLayer
## On-screen match information: phase and timer, banner, private messages,
## the catch meter, key hints, the role card, the ability icon, Htet's field
## notes and the end-of-match banner and roles. The vote has its own screen
## (vote_screen.gd). Text is in the player's language (Lang, milestone 7).

const UI := "res://assets/ui/"
const PASSIVE_ICONS := {
	"htet": "ability_htet_passive_field_notes", "may_thu": "ability_may_thu_passive_triage",
	"zaw": "ability_zaw_passive_route_sense", "su_lae": "ability_su_lae_passive_quick_fix",
	"daw_khin_mya": "ability_daw_khin_mya_passive_old_script", "kaung": "ability_kaung_passive_light_feet",
}

var m: Match
var ab: Abilities
var phase_label: Label
var banner_label: Label
var toast_label: Label
var hint_label: Label
var role_label: Label
var hold_bar: ProgressBar
var hold_label: Label
var end_label: Label
var _toast_t := 0.0
var _toast_msg: Variant = ""

# role card
var role_card: Control
var role_card_tex: TextureRect
var role_card_title: Label
var role_card_text: Label

# ability icon
var ability_box: Control
var ability_icon: TextureRect
var ability_mask: TextureRect
var ability_label: Label
var pick_label: Label

# end banner
var end_banner: NinePatchRect
var end_banner_label: Label

var notes_panel: PanelContainer
var notes_label: Label
var white: ColorRect


func setup(match_node: Match, abilities: Abilities) -> void:
	m = match_node
	ab = abilities
	m.changed.connect(_refresh)
	m.toast.connect(show_toast)
	m.role_set.connect(func(_r): _refresh())
	ab.note_added.connect(_on_note)
	Lang.changed.connect(_on_language)


func _ready() -> void:
	layer = 10
	phase_label = _label(22, Vector2(0, 10), Control.PRESET_CENTER_TOP)
	role_label = _label(14, Vector2(0, 44), Control.PRESET_CENTER_TOP, Color(0.85, 0.8, 0.7))
	banner_label = _label(20, Vector2(0, 116), Control.PRESET_CENTER_TOP)
	banner_label.custom_minimum_size = Vector2(820, 0)
	banner_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	toast_label = _label(17, Vector2(0, -160), Control.PRESET_CENTER_BOTTOM, Color(1, 0.85, 0.55))
	toast_label.custom_minimum_size = Vector2(760, 0)
	toast_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	hint_label = _label(15, Vector2(0, -40), Control.PRESET_CENTER_BOTTOM, Color(0.9, 0.9, 0.85))

	hold_bar = ProgressBar.new()
	hold_bar.set_anchors_preset(Control.PRESET_CENTER_BOTTOM)
	hold_bar.custom_minimum_size = Vector2(360, 18)
	hold_bar.position = Vector2(-180, -112)
	hold_bar.max_value = 1.0
	hold_bar.show_percentage = false
	hold_bar.visible = false
	add_child(hold_bar)
	hold_label = _label(15, Vector2(0, -140), Control.PRESET_CENTER_BOTTOM, Color(1, 0.6, 0.5))

	end_label = _label(15, Vector2(0, 250), Control.PRESET_CENTER_TOP, Color(0.95, 0.9, 0.8))
	_build_end_banner()
	_build_ability_box()
	_build_role_card()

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


# --- building ------------------------------------------------------------------------

func _build_role_card() -> void:
	role_card = Control.new()
	role_card.set_anchors_preset(Control.PRESET_FULL_RECT)
	role_card.mouse_filter = Control.MOUSE_FILTER_IGNORE
	role_card.visible = false
	add_child(role_card)
	var shade := ColorRect.new()
	shade.color = Color(0, 0, 0, 0.55)
	shade.set_anchors_preset(Control.PRESET_FULL_RECT)
	shade.mouse_filter = Control.MOUSE_FILTER_IGNORE
	role_card.add_child(shade)
	# The card art is 192x272 with empty text bars; shown at 1.5x, with the
	# text beside it so long Burmese lines have room.
	role_card_tex = TextureRect.new()
	role_card_tex.position = Vector2(250, 150)
	role_card_tex.size = Vector2(288, 408)
	role_card_tex.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	role_card_tex.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	role_card.add_child(role_card_tex)
	role_card_title = Label.new()
	role_card_title.position = Vector2(580, 170)
	role_card_title.size = Vector2(460, 50)
	role_card_title.add_theme_font_size_override("font_size", 30)
	role_card_title.add_theme_color_override("font_outline_color", Color(0.05, 0.04, 0.03))
	role_card_title.add_theme_constant_override("outline_size", 6)
	role_card.add_child(role_card_title)
	role_card_text = Label.new()
	role_card_text.position = Vector2(580, 236)
	role_card_text.size = Vector2(460, 320)
	role_card_text.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	role_card_text.add_theme_font_size_override("font_size", 16)
	role_card_text.add_theme_color_override("font_color", Color(0.95, 0.9, 0.8))
	role_card_text.add_theme_color_override("font_outline_color", Color(0.05, 0.04, 0.03))
	role_card_text.add_theme_constant_override("outline_size", 4)
	role_card.add_child(role_card_text)


func _build_ability_box() -> void:
	ability_box = Control.new()
	ability_box.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	ability_box.position = Vector2(-96, -132)
	ability_box.visible = false
	add_child(ability_box)
	var frame := TextureRect.new()
	frame.texture = _tex("abilities/ability_frame.png")
	frame.position = Vector2(8, 0)
	ability_box.add_child(frame)
	ability_icon = TextureRect.new()
	ability_icon.position = Vector2(12, 4)
	ability_box.add_child(ability_icon)
	ability_mask = TextureRect.new()
	ability_mask.texture = _tex("abilities/ability_cooldown_mask.png")
	ability_mask.position = Vector2(8, 0)
	ability_box.add_child(ability_mask)
	ability_label = Label.new()
	ability_label.position = Vector2(-280, 72)
	ability_label.size = Vector2(364, 40)
	ability_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	ability_label.add_theme_font_size_override("font_size", 14)
	ability_label.add_theme_color_override("font_color", Color(0.75, 0.9, 1.0))
	ability_label.add_theme_color_override("font_outline_color", Color(0.04, 0.05, 0.08))
	ability_label.add_theme_constant_override("outline_size", 6)
	ability_box.add_child(ability_label)
	pick_label = Label.new()
	pick_label.position = Vector2(-440, -118)
	pick_label.size = Vector2(524, 110)
	pick_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	pick_label.vertical_alignment = VERTICAL_ALIGNMENT_BOTTOM
	pick_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	pick_label.add_theme_font_size_override("font_size", 14)
	pick_label.add_theme_color_override("font_color", Color(0.95, 0.9, 0.78))
	pick_label.add_theme_color_override("font_outline_color", Color(0.04, 0.05, 0.08))
	pick_label.add_theme_constant_override("outline_size", 6)
	ability_box.add_child(pick_label)


func _build_end_banner() -> void:
	end_banner = NinePatchRect.new()
	end_banner.set_anchors_preset(Control.PRESET_CENTER_TOP)
	end_banner.position = Vector2(-330, 150)
	end_banner.size = Vector2(660, 96)
	end_banner.patch_margin_left = 48
	end_banner.patch_margin_right = 48
	end_banner.visible = false
	add_child(end_banner)
	end_banner_label = Label.new()
	end_banner_label.set_anchors_preset(Control.PRESET_FULL_RECT)
	end_banner_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	end_banner_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	end_banner_label.position.y = -6
	end_banner_label.add_theme_font_size_override("font_size", 28)
	end_banner_label.add_theme_color_override("font_color", Color(0.98, 0.94, 0.85))
	end_banner_label.add_theme_color_override("font_outline_color", Color(0.2, 0.08, 0.05))
	end_banner_label.add_theme_constant_override("outline_size", 6)
	end_banner.add_child(end_banner_label)


# --- updates -----------------------------------------------------------------------------

func show_toast(text: Variant) -> void:
	_toast_msg = text
	var shown := Lang.msg(text)
	toast_label.text = shown
	_toast_t = 7.0 + shown.length() / 40.0     # long messages stay longer


## Htet's camera flash, seen up close.
func white_flash() -> void:
	white.color.a = 0.85
	create_tween().tween_property(white, "color:a", 0.0, 0.6)


func _on_note(text: Variant) -> void:
	if not (text is String and text.is_empty()):
		show_toast(["Note: {0}", text])
	_refresh_notes()


func _refresh_notes() -> void:
	notes_label.text = tr("Field notes" if ab.char_of(m.me()) == "htet" else "Notes") + "\n" + "\n".join(ab.notes.map(Lang.msg))


func _on_language() -> void:
	if _toast_t > 0.0:
		toast_label.text = Lang.msg(_toast_msg)
	_refresh_notes()
	_refresh()


func _process(delta: float) -> void:
	_toast_t -= delta
	toast_label.modulate.a = clampf(_toast_t, 0.0, 1.0)
	if m == null:
		return
	if m.running():
		var mins := int(m.time_left) / 60
		var secs := int(m.time_left) % 60
		var what := tr(Match.PHASE_NAMES[m.phase])
		if m.phase == Match.Phase.NIGHT:
			what = Lang.msg(["Night {0}", m.night_no])
		elif m.phase == Match.Phase.VOTE or m.phase == Match.Phase.RESULT:
			what = Lang.msg(["Vote {0} of {1}", maxi(1, m.vote_no + (1 if m.phase == Match.Phase.VOTE else 0)), Match.MAX_VOTES])
		phase_label.text = "%s   %d:%02d" % [what, mins, secs]
	_update_hold()
	_update_hints()
	_update_ability()
	role_card.visible = m.phase == Match.Phase.ROLES and not m.my_role.is_empty()


func _refresh() -> void:
	if m == null:
		return
	if not m.running() and m.phase != Match.Phase.END:
		phase_label.text = ""
	elif m.phase == Match.Phase.END:
		phase_label.text = tr("Match over")
	# The vote screen shows the vote's own text; the banner is for the map.
	var on_vote := m.phase == Match.Phase.VOTE or m.phase == Match.Phase.RESULT
	banner_label.text = "" if on_vote or m.phase == Match.Phase.LOBBY or m.phase == Match.Phase.ROLES else Lang.msg(m.banner)
	var me := m.me()
	if m.my_role.is_empty() or m.phase == Match.Phase.LOBBY:
		role_label.text = ""
	else:
		var r := Lang.msg(["You are the GHOST (wearing {0}'s face)", m.face_name(me)]) if m.my_role == "ghost" \
			else Lang.msg(["You are a TRAVELER ({0})", m.face_name(me)])
		if not m.is_alive(me) and m.running():
			r += "   ·   " + tr("you are one of the lost")
		role_label.text = r
	_refresh_role_card()
	_refresh_end()


func _refresh_role_card() -> void:
	if m.my_role.is_empty():
		return
	var me := m.me()
	var ghost := m.my_role == "ghost"
	role_card_tex.texture = _tex("vote/role_card_ghost.png" if ghost else "vote/role_card_traveler.png")
	role_card_title.text = tr("You are the GHOST") if ghost else tr("You are a TRAVELER")
	role_card_title.add_theme_color_override("font_color", Color(0.9, 0.45, 0.4) if ghost else Color(0.98, 0.9, 0.7))
	var lines: Array[String] = []
	if ghost:
		lines.append(Lang.msg(["You wear {0}'s face. No one else knows.", m.face_name(me)]))
		lines.append(tr("At night press T to transform, then E next to a traveler to catch them. One catch a night. In the day, lie."))
	else:
		lines.append(Lang.msg(["You are {0}.", m.face_name(me)]))
		lines.append(tr("Stay together at night, watch who disappears, and vote out the ghost."))
	var info := ab.ability_of(me)
	if not info.is_empty():
		lines.append("")
		lines.append(Lang.msg(["Q: {0}. {1}", "#" + info.name, "#" + info.desc]))
		lines.append(tr(info.passive))
	if ghost:
		lines.append("")
		lines.append(Lang.msg(["G: copy {0}'s small habits, so you look real.", m.face_name(me)]))
	role_card_text.text = "\n".join(lines)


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
		hold_label.text = Lang.msg(["You are being taken! Mash SPACE  (struggle {0}%)", int(h.struggle * 100)])
	elif h.ghost == me:
		hold_label.text = Lang.msg(["Holding {0}...", m.player_name(h.target)])
	else:
		hold_label.text = tr("Someone is being taken nearby!")


func _update_hints() -> void:
	var me := m.me()
	var t: Variant = ""
	if not m.running():
		if Net.online and Net.is_host():
			t = ["F5: start the match ({0} players, need {1}+)", Net.players.size(), Match.MIN_PLAYERS]
		elif Net.online:
			t = "Waiting for the host to start the match."
	elif not m.is_alive(me):
		t = "You are one of the lost.  Tab: watch another player.  Enter: talk with the lost."
	elif m.phase == Match.Phase.NIGHT:
		t = "T: transform    E: catch (in ghost form, next to a traveler)    Q: your face's ability" \
			if m.my_role == "ghost" else "Stay close to others.  E: pull a held traveler free.  Q: your ability"
	elif m.phase == Match.Phase.DAY:
		t = "Talk it over.  Enter: chat  ·  1–9: quick chat"
	hint_label.text = Lang.msg(t)


func _update_ability() -> void:
	var me := m.me()
	var info := ab.ability_of(me)
	notes_panel.visible = not ab.notes.is_empty() and m.running() and m.phase == Match.Phase.DAY
	# Milestone 11: before the match, the box shows the picked ability (Q changes it).
	var picking := not m.running() and (Net.online or Net.solo) and not info.is_empty()
	var show := m.running() and m.is_alive(me) and m.phase != Match.Phase.ROLES \
		and m.phase != Match.Phase.VOTE and m.phase != Match.Phase.RESULT and not info.is_empty()
	ability_box.visible = show or picking
	if not (show or picking):
		return
	ability_icon.texture = _tex("abilities/%s.png" % info.icon)
	pick_label.visible = picking
	if picking:
		ability_mask.visible = false
		ability_label.text = ""
		pick_label.text = Lang.msg(["Ability {0} of 3: {1}   (Q: change)", ab.opt_of(me) + 1, "#" + info.name]) + "\n" + tr(info.desc)
		return
	var f := ab.cooldown_fraction(me)
	ability_mask.visible = f > 0.0
	ability_mask.modulate.a = 0.35 + 0.5 * f
	var t := Lang.msg(ab.charge_text(me))
	if ab.is_shaken(me):
		t = Lang.msg(["You are shaken ({0} s)", ceili(ab.shaken[me])]) + "\n" + t
	if ab.is_blinded(me):
		t = tr("Blinded!") + "\n" + t
	if m.my_role == "ghost":
		t += "\n" + (tr("G: habits ON (you look real)") if _ghost_habits() else tr("G: habits OFF"))
	ability_label.text = t


func _ghost_habits() -> bool:
	var p: Player = m.village.player if m.village else null
	return p != null and is_instance_valid(p) and p.tell_on


func _refresh_end() -> void:
	var over := m.phase == Match.Phase.END and not m.winner.is_empty()
	end_banner.visible = over
	if over:
		var ghost_won := m.winner == "ghost"
		end_banner.texture = _tex("vote/banner_ghost_wins.png" if ghost_won else "vote/banner_travelers_win.png")
		end_banner_label.text = tr("THE GHOST WINS") if ghost_won else tr("TRAVELERS WIN")
	if m.shown_roles.is_empty() or m.phase != Match.Phase.END:
		end_label.text = ""
		return
	var lines := [tr("Who was who:")]
	for id in m.shown_roles:
		lines.append("%s (%s): %s" % [m.player_name(id), Lang.msg(m.face_name(id)),
			tr("the GHOST") if m.shown_roles[id] == "ghost" else tr("a traveler")])
	end_label.text = "\n".join(lines)


# --- helpers -----------------------------------------------------------------------------

static var _tex_cache := {}
static func _tex(path: String) -> Texture2D:
	if not _tex_cache.has(path):
		_tex_cache[path] = load(UI + path) if ResourceLoader.exists(UI + path) else null
	return _tex_cache[path]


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
