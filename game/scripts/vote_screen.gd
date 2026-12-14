class_name VoteScreen
extends CanvasLayer
## The vote screen (milestone 7), built from the vote kit in art/2d/ui/vote
## (ui_notes.md and vote_screen_mockup.png): an old photo album page with a
## painted portrait of every player, a pocket-watch timer, wax vote tokens and
## a rubber stamp for the banished. The sprites hold no text; every word is a
## Label in the player's language.
##
## Shown in the VOTE and RESULT phases. Click a portrait, then "Vote". Votes stay
## hidden until everyone has voted (rules); then the tokens land on the portraits.
## The lost (caught or banished) fade like water-damaged photos.

const KIT := "res://assets/ui/vote/"
const GRID_X := 40
const GRID_Y := 70
const STEP := Vector2(196, 300)

var m: Match
var root: Control
var cards := {}            # peer id -> {"box", "frame", "portrait", "mat", "status", "plate", "face", "tokens", "stamp"}
var watch_hand: TextureRect
var pips: Array[TextureRect] = []
var info_label: Label
var vote_btn: TextureButton
var vote_label: Label
var skip_btn: TextureButton
var skip_label: Label
var tray: NinePatchRect
var tray_tokens: HBoxContainer
var failed_banner: NinePatchRect
var failed_label: Label
var selected := 0
var _key := ""
var _stamped := 0
var _revealed := -1        # the vote whose result sounds have played


func setup(match_node: Match) -> void:
	m = match_node
	m.changed.connect(_refresh)
	Lang.changed.connect(func(): _key = ""; _refresh())


func _ready() -> void:
	layer = 12
	root = Control.new()
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_STOP
	add_child(root)
	var bg := TextureRect.new()
	bg.texture = load(KIT + "vote_bg_1280.png")
	bg.set_anchors_preset(Control.PRESET_FULL_RECT)
	bg.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	bg.stretch_mode = TextureRect.STRETCH_SCALE
	bg.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(bg)

	# Pocket watch with a hand that goes round once over the vote.
	var face := _tex_rect("timer_watch_face.png", Vector2(584, 30))
	root.add_child(face)
	watch_hand = _tex_rect("timer_watch_hand.png", Vector2(584, 30))
	watch_hand.pivot_offset = Vector2(56, 56)
	root.add_child(watch_hand)
	for i in Match.MAX_VOTES:
		var pip := _tex_rect("round_pip_empty.png", Vector2(650 + i * 26, 160))
		root.add_child(pip)
		pips.append(pip)

	info_label = Label.new()
	info_label.position = Vector2(640, 196)
	info_label.size = Vector2(250, 330)
	info_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	info_label.add_theme_font_size_override("font_size", 16)
	info_label.add_theme_color_override("font_color", Color(0.93, 0.89, 0.81))
	root.add_child(info_label)

	failed_banner = NinePatchRect.new()
	failed_banner.texture = load(KIT + "banner_failed_vote.png")
	failed_banner.patch_margin_left = 48
	failed_banner.patch_margin_right = 48
	failed_banner.position = Vector2(615, 420)
	failed_banner.size = Vector2(290, 80)
	failed_banner.visible = false
	root.add_child(failed_banner)
	failed_label = _plate_label(failed_banner, 20, Color(0.98, 0.94, 0.85))

	vote_btn = _button("btn_vote", Vector2(642, 562))
	vote_btn.set_meta("sound", "vote_cast")
	vote_btn.pressed.connect(_on_vote)
	vote_label = _plate_label(vote_btn, 18, Color(0.24, 0.17, 0.1))
	skip_btn = _button("btn_skip", Vector2(657, 632))
	skip_btn.set_meta("sound", "vote_cast")
	skip_btn.pressed.connect(_on_skip)
	skip_label = _plate_label(skip_btn, 16, Color(0.3, 0.24, 0.17))

	tray = NinePatchRect.new()
	tray.texture = load(KIT + "skip_pile_tray.png")
	tray.patch_margin_left = 12
	tray.patch_margin_top = 12
	tray.patch_margin_right = 12
	tray.patch_margin_bottom = 12
	tray.position = Vector2(232, 640)
	tray.size = Vector2(176, 56)
	root.add_child(tray)
	tray_tokens = HBoxContainer.new()
	tray_tokens.position = Vector2(12, 14)
	tray_tokens.add_theme_constant_override("separation", -6)
	tray.add_child(tray_tokens)
	visible = false


func _process(_delta: float) -> void:
	if not visible or m == null:
		return
	var total: float = m.durations.get(Match.Phase.VOTE, 30.0)
	watch_hand.rotation = TAU * (1.0 - m.time_left / total) if m.phase == Match.Phase.VOTE else 0.0


## Rebuilds the cards when the players or the vote change.
func _refresh() -> void:
	if m == null:
		return
	visible = m.phase == Match.Phase.VOTE or m.phase == Match.Phase.RESULT
	if not visible:
		selected = 0
		_stamped = 0
		_revealed = -1
		return
	var me := m.me()
	var key := "%d|%d|%s|%s|%s|%s|%d" % [m.phase, m.vote_no, str(Net.players.keys()), str(m.voted.keys()),
		str(m.last_votes), str(m.alive), selected]
	if key == _key:
		return
	_key = key
	var ids: Array = Net.players.keys()
	ids.sort_custom(func(a, b): return Net.players[a].get("slot", 0) < Net.players[b].get("slot", 0))
	for id in cards.keys():
		if not id in ids:
			cards[id].box.queue_free()
			cards.erase(id)
	for i in ids.size():
		var id: int = ids[i]
		if not cards.has(id):
			cards[id] = _make_card(id)
		_update_card(id, Vector2(GRID_X + STEP.x * (i % 3), GRID_Y + STEP.y * (i / 3)))

	var voting := m.phase == Match.Phase.VOTE
	var can_vote := voting and m.is_alive(me) and not m.voted.has(me)
	vote_btn.visible = voting and m.is_alive(me)
	skip_btn.visible = voting and m.is_alive(me)
	vote_btn.disabled = not can_vote or selected == 0
	skip_btn.disabled = not can_vote
	vote_label.text = tr("Vote")
	skip_label.text = tr("Skip")
	for i in pips.size():
		var used := i < m.vote_no or (voting and i == m.vote_no)
		pips[i].texture = load(KIT + ("round_pip_used.png" if used else "round_pip_empty.png"))

	var lines: Array[String] = []
	if voting:
		lines.append(Lang.msg(m.banner))
		lines.append("")
		lines.append(Lang.msg(["{0} of {1} have voted.", m.voted.size(), m.living().size()]))
		if not m.is_alive(me):
			lines.append(tr("You are one of the lost: you can only watch."))
		elif m.voted.has(me):
			lines.append(tr("Your vote is in. Votes are shown when everyone has voted."))
		elif selected == 0:
			lines.append(tr("Click a portrait, then Vote. Or Skip."))
		else:
			lines.append(Lang.msg(["Vote to send {0} away?", m.player_name(selected)]))
	else:
		lines.append(Lang.msg(m.banner))
		if not m.last_votes.is_empty():
			lines.append("")
			lines.append(tr("How everyone voted:"))
			for voter in m.last_votes:
				var target: int = m.last_votes[voter]
				lines.append("%s  →  %s" % [m.player_name(voter), tr("Skip") if target == 0 else m.player_name(target)])
	info_label.text = "\n".join(lines)

	# Results: wax tokens on the portraits, grey ones in the skip tray.
	for c in tray_tokens.get_children():
		c.queue_free()
	var failed := m.phase == Match.Phase.RESULT
	for id in cards:
		for t in cards[id].tokens.get_children():
			t.queue_free()
	if m.phase == Match.Phase.RESULT:
		for voter in m.last_votes:
			var target: int = m.last_votes[voter]
			var tok := TextureRect.new()
			tok.tooltip_text = m.player_name(voter)
			if target == 0:
				tok.texture = load(KIT + "vote_token_skip.png")
				tray_tokens.add_child(tok)
			elif cards.has(target):
				tok.texture = load(KIT + "vote_token.png")
				cards[target].tokens.add_child(tok)
		if m.last_banished != 0 and cards.has(m.last_banished):
			failed = false
			_stamp(m.last_banished)
	failed_banner.visible = failed
	if m.phase == Match.Phase.RESULT and _revealed != m.vote_no:
		_revealed = m.vote_no
		_reveal_sounds()
	failed_label.text = tr("The vote failed")


func _make_card(id: int) -> Dictionary:
	var box := Control.new()
	box.size = Vector2(176, 270)
	root.add_child(box)
	var mat := ShaderMaterial.new()
	mat.shader = load("res://shaders/photo_fade.gdshader")
	mat.set_shader_parameter("seed", Vector2(id % 97, id % 89) * 0.37)
	var portrait := TextureRect.new()
	portrait.position = Vector2(10, 10)
	portrait.size = Vector2(154, 189)
	portrait.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	portrait.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	var char_id := m.char_of(id)
	if ResourceLoader.exists("res://assets/portraits/%s.png" % char_id):
		portrait.texture = load("res://assets/portraits/%s.png" % char_id)
	portrait.material = mat
	portrait.mouse_filter = Control.MOUSE_FILTER_IGNORE
	box.add_child(portrait)
	var frame := TextureButton.new()
	frame.set_meta("sound", "vote_select")
	frame.set_meta("hover_sound", "vote_hover_tick")
	frame.size = Vector2(176, 216)
	frame.pressed.connect(_on_pick.bind(id))
	box.add_child(frame)
	var status := TextureRect.new()
	status.position = Vector2(140, 4)
	status.mouse_filter = Control.MOUSE_FILTER_IGNORE
	box.add_child(status)
	var tokens := HBoxContainer.new()
	tokens.position = Vector2(14, 168)
	tokens.add_theme_constant_override("separation", -8)
	tokens.mouse_filter = Control.MOUSE_FILTER_IGNORE
	box.add_child(tokens)
	var plate := TextureRect.new()
	plate.texture = load(KIT + "name_plate.png")
	plate.position = Vector2(8, 224)
	plate.mouse_filter = Control.MOUSE_FILTER_IGNORE
	box.add_child(plate)
	var plate_label := _plate_label(plate, 15, Color(0.24, 0.17, 0.1))
	plate_label.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED     # a player's own name
	var face := Label.new()
	face.position = Vector2(0, 260)
	face.size = Vector2(176, 20)
	face.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	face.add_theme_font_size_override("font_size", 12)
	face.add_theme_color_override("font_color", Color(0.85, 0.79, 0.68))
	box.add_child(face)
	var stamp := TextureRect.new()
	stamp.texture = load(KIT + "stamp_banished.png")
	stamp.position = Vector2(0, 64)
	stamp.pivot_offset = Vector2(88, 44)
	stamp.visible = false
	stamp.mouse_filter = Control.MOUSE_FILTER_IGNORE
	box.add_child(stamp)
	var stamp_label := _plate_label(stamp, 18, Color(0.62, 0.2, 0.17))
	stamp_label.rotation_degrees = -8.0
	stamp_label.pivot_offset = Vector2(88, 44)
	return {"box": box, "frame": frame, "portrait": portrait, "mat": mat, "status": status,
		"plate": plate_label, "face": face, "tokens": tokens, "stamp": stamp, "stamp_label": stamp_label}


func _update_card(id: int, pos: Vector2) -> void:
	var c: Dictionary = cards[id]
	var me := m.me()
	var alive := m.is_alive(id)
	c.box.position = pos
	c.plate.text = m.player_name(id)
	c.face.text = Lang.msg(m.face_name(id))
	c.mat.set_shader_parameter("fade", 0.0 if alive else 0.55)
	var state := "normal"
	if not alive:
		state = "disabled"
	elif id == me:
		state = "you"
	elif id == selected:
		state = "hover"
	var f: TextureButton = c.frame
	f.texture_normal = load(KIT + "portrait_frame_%s.png" % state)
	f.texture_hover = load(KIT + ("portrait_frame_hover.png" if state == "normal" else "portrait_frame_%s.png" % state))
	f.disabled = not alive or id == me or m.phase != Match.Phase.VOTE or m.voted.has(me) or not m.is_alive(me)
	var icon := "status_alive"
	if not alive:
		icon = "status_banished" if m.banished.has(id) else "status_lost"
	elif m.voted.has(id) and m.phase == Match.Phase.VOTE:
		icon = "status_voted"
	c.status.texture = load(KIT + icon + ".png")
	c.stamp.visible = m.banished.has(id) and not alive
	c.stamp_label.text = tr("SENT AWAY")


## The rubber stamp lands on the banished portrait ("thunk").
func _stamp(id: int) -> void:
	if _stamped == id:
		return
	_stamped = id
	var s: TextureRect = cards[id].stamp
	s.visible = true
	s.scale = Vector2.ONE * 1.4
	s.modulate.a = 0.0
	var tw := create_tween().set_parallel()
	tw.tween_property(s, "scale", Vector2.ONE, 0.25).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_IN)
	tw.tween_property(s, "modulate:a", 1.0, 0.15)
	var mat: ShaderMaterial = cards[id].mat
	create_tween().tween_method(func(v): mat.set_shader_parameter("fade", v), 0.0, 0.55, 2.5)


## The result: one flip per vote, then the stamp and the role, or the failed vote.
func _reveal_sounds() -> void:
	var n := m.last_votes.size()
	for i in n:
		get_tree().create_timer(0.15 * i).timeout.connect(func(): Sound.ui("vote_reveal_flip", -4.0))
	var after := 0.15 * n + 0.4
	var who := m.last_banished
	if who == 0:
		get_tree().create_timer(after).timeout.connect(func(): Sound.ui("vote_failed"))
		return
	var role: String = m.shown_roles.get(who, "traveler")
	Sound.ui("vote_banished_stamp")     # with the stamp landing
	get_tree().create_timer(after + 1.2).timeout.connect(func():
		Sound.ui("vote_role_reveal_ghost" if role == "ghost" else "vote_role_reveal_traveler"))


func _on_pick(id: int) -> void:
	selected = id
	_key = ""
	_refresh()


func _on_vote() -> void:
	if selected != 0:
		m.cast_vote.rpc_id(1, selected)


func _on_skip() -> void:
	m.cast_vote.rpc_id(1, 0)


# --- helpers -----------------------------------------------------------------------------

func _tex_rect(file: String, pos: Vector2) -> TextureRect:
	var t := TextureRect.new()
	t.texture = load(KIT + file)
	t.position = pos
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return t


func _button(base: String, pos: Vector2) -> TextureButton:
	var b := TextureButton.new()
	b.texture_normal = load(KIT + base + "_normal.png")
	b.texture_hover = load(KIT + base + "_hover.png")
	b.texture_pressed = load(KIT + base + "_pressed.png")
	b.texture_disabled = load(KIT + base + "_disabled.png")
	b.position = pos
	root.add_child(b)
	return b


func _plate_label(parent: Control, size: int, color: Color) -> Label:
	var l := Label.new()
	l.set_anchors_preset(Control.PRESET_FULL_RECT)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l
