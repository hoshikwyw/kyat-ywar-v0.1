class_name Chat
extends CanvasLayer
## Text chat. Enter opens the box, Enter sends, Esc cancels.
## Living players can talk outside the night; the lost have their own channel
## at any time, which living players never see (rules: spectators).
## The host decides who receives each message.

const MAX_LINES := 8
const MAX_LEN := 160

var m: Match
var log_label: RichTextLabel
var input: LineEdit
var lines: Array[String] = []


func setup(match_node: Match) -> void:
	m = match_node


func _ready() -> void:
	layer = 11
	var box := VBoxContainer.new()
	box.set_anchors_preset(Control.PRESET_BOTTOM_LEFT)
	box.position = Vector2(12, -250)
	box.custom_minimum_size = Vector2(440, 230)
	add_child(box)
	log_label = RichTextLabel.new()
	log_label.bbcode_enabled = true
	log_label.scroll_following = true
	log_label.fit_content = false
	log_label.custom_minimum_size = Vector2(440, 196)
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
	box.add_child(input)


func is_typing() -> bool:
	return input.visible and input.has_focus()


func _unhandled_input(event: InputEvent) -> void:
	if not (Net.online or Net.solo):
		return
	if event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_ENTER or event.keycode == KEY_KP_ENTER:
			if not input.visible:
				input.visible = true
				input.grab_focus()
				get_viewport().set_input_as_handled()
		elif event.keycode == KEY_ESCAPE and input.visible:
			_close()
			get_viewport().set_input_as_handled()


func _input(event: InputEvent) -> void:
	if input.visible and event is InputEventKey and event.pressed and event.keycode == KEY_ESCAPE:
		_close()
		get_viewport().set_input_as_handled()


func _close() -> void:
	input.text = ""
	input.release_focus()
	input.visible = false


func _on_submit(text: String) -> void:
	text = text.strip_edges()
	_close()
	if text.is_empty():
		return
	if Net.online:
		send.rpc_id(1, text)
	else:
		_add_line("[color=#e8c98a]%s:[/color] %s" % [Net.my_name if Net.my_name else "You", text])


## Host: route a message to the right players.
@rpc("any_peer", "call_local", "reliable")
func send(text: String) -> void:
	if not Net.is_host():
		return
	var from := multiplayer.get_remote_sender_id()
	if from == 0:
		from = multiplayer.get_unique_id()
	text = text.strip_edges().left(MAX_LEN).replace("[", "(").replace("]", ")")
	var name := m.player_name(from)
	var lost := m.running() and not m.is_alive(from)
	if not lost and m.running() and m.phase == Match.Phase.NIGHT:
		_deliver(from, "[color=#c9a0a0]No talking at night: the village is listening.[/color]")
		return
	var line := ("[color=#9ab0d0](lost) %s:[/color] %s" if lost else "[color=#e8c98a]%s:[/color] %s") % [name, text]
	for id in Net.players:
		if lost and m.is_alive(id):
			continue          # the living never hear the lost
		_deliver(id, line)


func _deliver(id: int, line: String) -> void:
	if id == multiplayer.get_unique_id():
		_add_line(line)
	else:
		_recv.rpc_id(id, line)


@rpc("authority", "reliable")
func _recv(line: String) -> void:
	_add_line(line)


func _add_line(line: String) -> void:
	lines.append(line)
	while lines.size() > MAX_LINES:
		lines.pop_front()
	log_label.text = "\n".join(lines)
