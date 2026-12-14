class_name LobbyMenu
extends CanvasLayer
## Start menu shown over the village: host, join or play solo.
## Esc opens it again during a session (to leave).
## Milestone 7: a language switch (English / မြန်မာ) and a Story button that
## replays the intro. Static texts are translation keys (Godot translates
## Controls by themselves); status lines go through tr().

signal story_requested

var panel: PanelContainer
var name_edit: LineEdit
var char_pick: OptionButton
var address_edit: LineEdit
var status: Label
var leave_button: Button
var start_box: VBoxContainer
var lang_pick: OptionButton
var _status_msg: Variant = ""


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
	box.add_child(_label("ကျတ်ရွာ", 24, Color(0.95, 0.85, 0.6)))
	box.add_child(_label("Local multiplayer test (2–6 players)", 15, Color(0.8, 0.75, 0.65)))

	lang_pick = OptionButton.new()
	lang_pick.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
	for code in Lang.LANGUAGES:
		lang_pick.add_item(Lang.LANGUAGES[code])
		lang_pick.set_item_metadata(lang_pick.item_count - 1, code)
		if code == Lang.lang:
			lang_pick.select(lang_pick.item_count - 1)
	lang_pick.item_selected.connect(func(i): Lang.set_language(lang_pick.get_item_metadata(i)))
	var story_btn := Button.new()
	story_btn.text = "Story"
	story_btn.pressed.connect(func(): story_requested.emit())
	var top_row := _row("Language", lang_pick)
	top_row.add_child(story_btn)
	box.add_child(top_row)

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
		char_pick.add_item(Net.CHARACTER_NAMES[c])     # translated by the OptionButton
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


func show_status(text: Variant) -> void:
	visible = true
	_status_msg = text
	status.text = Lang.msg(text)


func _notification(what: int) -> void:
	if what == NOTIFICATION_TRANSLATION_CHANGED and status != null:
		status.text = Lang.msg(_status_msg)


func on_session_started() -> void:
	start_box.visible = false
	leave_button.visible = true
	if Net.online and Net.is_host():
		var addrs := Net.local_addresses()
		show_status(["{0}\n{1}\n\n{2}", ["Hosting on port {0}. Friends join with one of these addresses:", Net.PORT],
			"\n".join(addrs) if not addrs.is_empty() else "#(no network address found)", "#Press Esc to close or open this menu."])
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
		show_status(["Could not host (error {0}). Is another game already using port {1}?", err, Net.PORT])


func _on_join() -> void:
	_apply_choices()
	if address_edit.text.strip_edges().is_empty():
		show_status("Type the host's address first.")
		return
	var err := Net.join(address_edit.text)
	show_status(["Connecting to {0} ...", address_edit.text.strip_edges()] if err == OK
		else ["Could not start connecting (error {0}).", err])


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
