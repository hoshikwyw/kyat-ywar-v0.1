class_name Chat
extends CanvasLayer
## Text chat and quick-chat phrases (2D plan §11, decision 4).
## Enter opens the box, Enter sends, Esc cancels.
## Living players can talk outside the night; the lost have their own channel
## at any time, which living players never see (rules: spectators).
## The host decides who receives each message.
##
## Milestone 7:
## - Quick chat: the chips under the box (or keys 1–9 while the box is closed).
##   Phrases travel as Lang messages, so everyone reads them in their own language.
## - Speech bubbles: `said` tells the village to draw a bubble over the speaker.
## - On the vote screen the chat moves to the right-hand panel of the album page.

signal said(from: int, entry: Dictionary)
## Milestone 8: every chat line this computer gets (for the message sound).
signal received(entry: Dictionary)

const MAX_LINES := 8
const MAX_LEN := 160
const KIT := "res://assets/ui/vote/"

## Quick-chat phrases: [key, what the blank takes ("" / "loc" / "player")].
const PHRASES := [
	["Over here.", ""], ["Help!", ""], ["Stay together tonight.", ""],
	["I saw the ghost near {0}.", "loc"], ["I was at {0}.", "loc"], ["Where were you, {0}?", "player"],
	["I trust {0}.", "player"], ["I don't trust {0}.", "player"], ["I vote for {0}.", "player"],
	["Skip this vote.", ""], ["It wasn't me.", ""],
]
## Location names inside quick-chat sentences ("the Tea Shop").
const QC_LOCATIONS := ["qc.loc.1", "qc.loc.2", "qc.loc.3", "qc.loc.4", "qc.loc.5", "qc.loc.6", "qc.loc.7", "qc.loc.8"]

var m: Match
var panel: PanelContainer
var log_label: RichTextLabel
var input: LineEdit
var chips: HFlowContainer
var entries: Array = []        # {"name", "text" or "msg", "lost", "from"} or {"system"}
var _pending := -1             # phrase waiting for its blank to be picked
var _vote_layout := false
var _plain_style: StyleBoxFlat
var _vote_style: StyleBoxTexture


func setup(match_node: Match) -> void:
	m = match_node
	Lang.changed.connect(func(): _render(); _build_chips())


func _ready() -> void:
	layer = 13         # over the vote screen
	_plain_style = StyleBoxFlat.new()
	_plain_style.bg_color = Color(0, 0, 0, 0.0)
	_vote_style = StyleBoxTexture.new()
	_vote_style.texture = load(KIT + "chat_panel.png")
	_vote_style.set_texture_margin_all(14)
	_vote_style.set_content_margin_all(16)

	panel = PanelContainer.new()
	panel.add_theme_stylebox_override("panel", _plain_style)
	panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(panel)
	var box := VBoxContainer.new()
	box.add_theme_constant_override("separation", 6)
	box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel.add_child(box)
	log_label = RichTextLabel.new()
	log_label.bbcode_enabled = true
	log_label.scroll_following = true
	log_label.fit_content = false
	log_label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	log_label.add_theme_font_size_override("normal_font_size", 14)
	log_label.add_theme_color_override("default_color", Color(0.95, 0.92, 0.85))
	log_label.add_theme_color_override("font_outline_color", Color(0.05, 0.04, 0.03))
	log_label.add_theme_constant_override("outline_size", 4)
	box.add_child(log_label)
	input = LineEdit.new()
	input.placeholder_text = "Type and press Enter (Esc to cancel)"
	input.max_length = MAX_LEN
	input.visible = false
	input.text_submitted.connect(_on_submit)
	var input_style := StyleBoxTexture.new()
	input_style.texture = load(KIT + "chat_input.png")
	input_style.set_texture_margin_all(8)
	input_style.set_content_margin_all(8)
	input.add_theme_stylebox_override("normal", input_style)
	input.add_theme_stylebox_override("focus", input_style)
	box.add_child(input)
	chips = HFlowContainer.new()
	chips.add_theme_constant_override("h_separation", 4)
	chips.add_theme_constant_override("v_separation", 4)
	chips.visible = false
	box.add_child(chips)
	_layout()


func _process(_delta: float) -> void:
	var want := m != null and (m.phase == Match.Phase.VOTE or m.phase == Match.Phase.RESULT)
	if want != _vote_layout:
		_vote_layout = want
		_layout()
	var show_chips := (Net.online or Net.solo) and (input.visible or _vote_layout or _pending >= 0) and _can_talk()
	if show_chips != chips.visible:
		chips.visible = show_chips
		if show_chips:
			_build_chips()


func _layout() -> void:
	if _vote_layout:
		panel.position = Vector2(920, 40)
		panel.custom_minimum_size = Vector2(320, 640)
		panel.size = Vector2(320, 640)
		panel.add_theme_stylebox_override("panel", _vote_style)
		log_label.custom_minimum_size = Vector2(288, 380)
	else:
		panel.position = Vector2(12, 720 - 340)
		panel.custom_minimum_size = Vector2(440, 0)
		panel.size = Vector2(440, 0)
		panel.add_theme_stylebox_override("panel", _plain_style)
		log_label.custom_minimum_size = Vector2(440, 170)
	_build_chips()


func is_typing() -> bool:
	return input.visible and input.has_focus()


## Living players: not at night. The lost: any time (their own channel).
func _can_talk() -> bool:
	if m == null or not m.running():
		return true
	return not m.is_alive(m.me()) or m.phase != Match.Phase.NIGHT


func _unhandled_input(event: InputEvent) -> void:
	if not (Net.online or Net.solo):
		return
	if event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_ENTER or event.keycode == KEY_KP_ENTER:
			if not input.visible:
				input.visible = true
				input.grab_focus()
				get_viewport().set_input_as_handled()
		elif event.keycode == KEY_ESCAPE and (input.visible or _pending >= 0):
			_close()
			get_viewport().set_input_as_handled()
		elif event.keycode >= KEY_1 and event.keycode <= KEY_9 and not input.visible and _can_talk() \
				and m != null and m.running():
			if _pending >= 0:
				_pick_blank(event.keycode - KEY_1)
			else:
				_chip_pressed(event.keycode - KEY_1)
			get_viewport().set_input_as_handled()


func _input(event: InputEvent) -> void:
	if input.visible and event is InputEventKey and event.pressed and event.keycode == KEY_ESCAPE:
		_close()
		get_viewport().set_input_as_handled()


func _close() -> void:
	input.text = ""
	input.release_focus()
	input.visible = false
	_pending = -1
	_build_chips()


func _on_submit(text: String) -> void:
	text = text.strip_edges()
	_close()
	if text.is_empty():
		return
	if Net.online:
		send.rpc_id(1, text)
	else:
		_add({"name": Net.my_name if Net.my_name else "You", "text": text, "lost": false})


# --- quick chat ----------------------------------------------------------------------------

## The choices for the blank of the pending phrase: [label, argument].
func _blank_options() -> Array:
	var out := []
	if _pending < 0:
		return out
	if PHRASES[_pending][1] == "loc":
		for key in QC_LOCATIONS:
			out.append([tr(key), "#" + key])
	else:
		for id in (m.living() if m and m.running() else Net.players.keys()):
			if id != multiplayer.get_unique_id():
				out.append([m.player_name(id), m.player_name(id)])
	return out


func _build_chips() -> void:
	if chips == null:
		return
	for c in chips.get_children():
		c.queue_free()
	if _pending < 0:
		for i in PHRASES.size():
			var label := Lang.msg([PHRASES[i][0], "…"])
			_add_chip(("%d  " % (i + 1) if i < 9 else "") + label, _chip_pressed.bind(i))
	else:
		var opts := _blank_options()
		for i in opts.size():
			_add_chip(("%d  " % (i + 1) if i < 9 else "") + opts[i][0], _send_phrase.bind(_pending, opts[i][1]))
		_add_chip("✕", func(): _pending = -1; _build_chips())


func _add_chip(text: String, on_press: Callable) -> void:
	var b := Button.new()
	b.text = text
	b.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
	b.focus_mode = Control.FOCUS_NONE
	b.add_theme_font_size_override("font_size", 12)
	for state in ["normal", "hover", "pressed", "disabled"]:
		var s := StyleBoxTexture.new()
		s.texture = load(KIT + "btn_quickchat_%s.png" % state)
		s.texture_margin_left = 8
		s.texture_margin_top = 6
		s.texture_margin_right = 8
		s.texture_margin_bottom = 8
		s.set_content_margin_all(5)
		s.content_margin_left = 10
		s.content_margin_right = 10
		b.add_theme_stylebox_override(state, s)
	for c in ["font_color", "font_hover_color", "font_pressed_color"]:
		b.add_theme_color_override(c, Color(0.24, 0.17, 0.1))
	b.pressed.connect(on_press)
	chips.add_child(b)


func _chip_pressed(i: int) -> void:
	if i < 0 or i >= PHRASES.size():
		return
	if PHRASES[i][1].is_empty():
		_send_phrase(i, "")
	else:
		_pending = i
		_build_chips()


func _pick_blank(i: int) -> void:
	var opts := _blank_options()
	if i >= 0 and i < opts.size():
		_send_phrase(_pending, opts[i][1])


func _send_phrase(i: int, arg: String) -> void:
	_pending = -1
	_build_chips()
	if Net.online:
		send_phrase.rpc_id(1, i, arg)
	else:
		_add({"name": Net.my_name if Net.my_name else "You", "msg": _phrase_msg(i, arg), "lost": false})


func _phrase_msg(i: int, arg: String) -> Variant:
	return PHRASES[i][0] if PHRASES[i][1].is_empty() else [PHRASES[i][0], arg]


# --- host routing -----------------------------------------------------------------------------

## Host: route a typed message to the right players.
@rpc("any_peer", "call_local", "reliable")
func send(text: String) -> void:
	if not Net.is_host():
		return
	text = text.strip_edges().left(MAX_LEN).replace("[", "(").replace("]", ")")
	_route(_from(), {"text": text})


## Host: route a quick-chat phrase. `arg` is a location key ("#qc.loc.N") or a player's name.
@rpc("any_peer", "call_local", "reliable")
func send_phrase(i: int, arg: String) -> void:
	if not Net.is_host() or i < 0 or i >= PHRASES.size():
		return
	var kind: String = PHRASES[i][1]
	if kind == "loc" and not arg.substr(1) in QC_LOCATIONS:
		return
	if kind == "player":
		arg = arg.left(24).replace("[", "(").replace("]", ")").replace("{", "(").replace("}", ")")
	_route(_from(), {"msg": _phrase_msg(i, arg)})


func _from() -> int:
	var from := multiplayer.get_remote_sender_id()
	return from if from != 0 else multiplayer.get_unique_id()


func _route(from: int, entry: Dictionary) -> void:
	var lost := m.running() and not m.is_alive(from)
	if not lost and m.running() and m.phase == Match.Phase.NIGHT:
		_deliver(from, {"system": "No talking at night: the village is listening."})
		return
	entry["name"] = m.player_name(from)
	entry["from"] = from
	entry["lost"] = lost
	for id in Net.players:
		if lost and m.is_alive(id):
			continue          # the living never hear the lost
		_deliver(id, entry)


func _deliver(id: int, entry: Dictionary) -> void:
	if id == multiplayer.get_unique_id():
		_add(entry)
	else:
		_recv.rpc_id(id, entry)


@rpc("authority", "reliable")
func _recv(entry: Dictionary) -> void:
	_add(entry)


# --- showing ----------------------------------------------------------------------------------

func _add(entry: Dictionary) -> void:
	entries.append(entry)
	while entries.size() > MAX_LINES:
		entries.pop_front()
	_render()
	received.emit(entry)
	if entry.has("from") and not entry.get("lost", false):
		said.emit(entry.from, entry)


func _render() -> void:
	var lines := []
	for e in entries:
		if e.has("system"):
			lines.append("[color=#c9a0a0]%s[/color]" % _esc(Lang.msg(e.system)))
			continue
		var body := _esc(Lang.msg(e.msg)) if e.has("msg") else _esc(e.text)
		var who := _esc(e.name)
		if e.get("lost", false):
			lines.append("[color=#9ab0d0](%s) %s:[/color] %s" % [tr("lost"), who, body])
		else:
			lines.append("[color=#e8c98a]%s:[/color] %s" % [who, body])
	log_label.text = "\n".join(lines)


static func _esc(s: String) -> String:
	return s.replace("[", "(").replace("]", ")")
