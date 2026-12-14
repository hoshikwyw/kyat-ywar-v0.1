class_name LobbyMenu
extends CanvasLayer
## Start menu shown over the village: host, join or play solo.
## Esc opens it again during a session (to leave).
## (English only for now: Burmese text needs a Myanmar font, not added yet.)

var panel: PanelContainer
var name_edit: LineEdit
var char_pick: OptionButton
var address_edit: LineEdit
var status: Label
var leave_button: Button
var start_box: VBoxContainer


func _ready() -> void:
	layer = 20
	var shade := ColorRect.new()
	shade.color = Color(0, 0, 0, 0.45)
	shade.set_anchors_preset(Control.PRESET_FULL_RECT)
	shade.mouse_filter = Control.MOUSE_FILTER_STOP
	add_child(shade)

	var center := CenterContainer.new()
	center.set_anchors_preset(Control.PRESET_FULL_RECT)
	shade.add_child(center)
	panel = PanelContainer.new()
	var style := StyleBoxFlat.new()
	style.bg_color = Color(0.1, 0.08, 0.06, 0.94)
	style.border_color = Color(0.55, 0.42, 0.28)
	style.set_border_width_all(2)
	style.set_corner_radius_all(8)
	style.set_content_margin_all(22)
	panel.add_theme_stylebox_override("panel", style)
	center.add_child(panel)

	var box := VBoxContainer.new()
	box.add_theme_constant_override("separation", 10)
	box.custom_minimum_size = Vector2(460, 0)
	panel.add_child(box)
	box.add_child(_label("Kyat Ywar", 30))
	box.add_child(_label("Local multiplayer test (2–6 players)", 15, Color(0.8, 0.75, 0.65)))

	start_box = VBoxContainer.new()
	start_box.add_theme_constant_override("separation", 10)
	box.add_child(start_box)

	name_edit = LineEdit.new()
	name_edit.placeholder_text = "Your name"
	name_edit.max_length = 16
	name_edit.text = Net.my_name if Net.my_name != "Player" else ""
	start_box.add_child(_row("Name", name_edit))

	char_pick = OptionButton.new()
	char_pick.add_item("Any free traveler")
	for c in Net.CHARACTERS:
		char_pick.add_item(Net.CHARACTER_NAMES[c])
	start_box.add_child(_row("Traveler", char_pick))

	var host_btn := Button.new()
	host_btn.text = "Host a game"
	host_btn.pressed.connect(_on_host)
	start_box.add_child(host_btn)

	address_edit = LineEdit.new()
	address_edit.placeholder_text = "Host address, e.g. 192.168.1.20 or 100.x.x.x"
	address_edit.text = "127.0.0.1"
	var join_btn := Button.new()
	join_btn.text = "Join"
	join_btn.pressed.connect(_on_join)
	var join_row := HBoxContainer.new()
	address_edit.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	join_row.add_child(address_edit)
	join_row.add_child(join_btn)
	start_box.add_child(join_row)

	var solo_btn := Button.new()
	solo_btn.text = "Walk around alone (no network)"
	solo_btn.pressed.connect(_on_solo)
	start_box.add_child(solo_btn)

	leave_button = Button.new()
	leave_button.text = "Leave the game"
	leave_button.pressed.connect(_on_leave)
	leave_button.visible = false
	box.add_child(leave_button)

	status = _label("", 14, Color(0.95, 0.8, 0.55))
	status.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	box.add_child(status)


func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("ui_cancel") and (Net.online or Net.solo):
		visible = not visible
		get_viewport().set_input_as_handled()


func show_status(text: String) -> void:
	visible = true
	status.text = text


func on_session_started() -> void:
	start_box.visible = false
	leave_button.visible = true
	if Net.online and Net.is_host():
		status.text = "Hosting on port %d. Friends join with one of these addresses:\n%s\n\nPress Esc to close or open this menu." % [
			Net.PORT, "\n".join(Net.local_addresses()) if not Net.local_addresses().is_empty() else "(no network address found)"]
		visible = true    # keep the addresses on screen until the host closes it
	else:
		visible = false


func on_session_ended(reason: String) -> void:
	start_box.visible = true
	leave_button.visible = false
	show_status(reason)


func _apply_choices() -> void:
	Net.my_name = name_edit.text.strip_edges()
	Net.my_char = "" if char_pick.selected <= 0 else Net.CHARACTERS[char_pick.selected - 1]


func _on_host() -> void:
	_apply_choices()
	var err := Net.host()
	if err != OK:
		show_status("Could not host (error %d). Is another game already using port %d?" % [err, Net.PORT])


func _on_join() -> void:
	_apply_choices()
	if address_edit.text.strip_edges().is_empty():
		show_status("Type the host's address first.")
		return
	var err := Net.join(address_edit.text)
	show_status("Connecting to %s ..." % address_edit.text.strip_edges() if err == OK
		else "Could not start connecting (error %d)." % err)


func _on_solo() -> void:
	_apply_choices()
	Net.start_solo()


func _on_leave() -> void:
	Net.leave()
	on_session_ended("You left the game.")


func _label(text: String, size: int, color := Color(1, 0.95, 0.85)) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	return l


func _row(title: String, control: Control) -> HBoxContainer:
	var row := HBoxContainer.new()
	var l := _label(title, 15)
	l.custom_minimum_size = Vector2(90, 0)
	row.add_child(l)
	control.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	row.add_child(control)
	return row
