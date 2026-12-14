class_name LobbyMenu
extends CanvasLayer
## Start menu shown over the village: host, join or play solo.
## Esc opens it again during a session (to leave).
## Milestone 7: a language switch (English / မြန်မာ) and a Story button that
## replays the intro. Static texts are translation keys (Godot translates
## Controls by themselves); status lines go through tr().

signal story_requested
signal credits_requested
signal licences_requested

var panel: PanelContainer
var name_edit: LineEdit
var char_pick: OptionButton
var address_edit: LineEdit
var status: Label
var leave_button: Button
var start_box: VBoxContainer
var lang_pick: OptionButton
var _status_msg: Variant = ""
var main_page: VBoxContainer
var settings_page: VBoxContainer
var help_page: VBoxContainer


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

	var pages := VBoxContainer.new()
	panel.add_child(pages)
	var box := VBoxContainer.new()
	box.add_theme_constant_override("separation", 10)
	box.custom_minimum_size = Vector2(460, 0)
	pages.add_child(box)
	main_page = box
	var logo := TextureRect.new()
	logo.texture = load("res://assets/ui/menu/logo_kyat_ywar.png")
	logo.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	logo.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	logo.custom_minimum_size = Vector2(460, 150)
	box.add_child(logo)
	box.add_child(_label("Playtest build: 3–6 players", 15, Color(0.8, 0.75, 0.65)))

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
	var more_row := HBoxContainer.new()
	var settings_btn := Button.new()
	settings_btn.text = "Settings"
	settings_btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	settings_btn.pressed.connect(_show_page.bind("settings"))
	var help_btn := Button.new()
	help_btn.text = "How to play"
	help_btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	help_btn.pressed.connect(_show_page.bind("help"))
	more_row.add_child(settings_btn)
	more_row.add_child(help_btn)
	var credits_btn := Button.new()
	credits_btn.text = "Credits"
	credits_btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	credits_btn.pressed.connect(func(): credits_requested.emit())
	more_row.add_child(credits_btn)
	box.add_child(more_row)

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

	var quit_btn := Button.new()
	quit_btn.text = "Quit"
	quit_btn.set_meta("sound", "ui_back_cancel")
	quit_btn.pressed.connect(func(): get_tree().quit())
	box.add_child(quit_btn)

	status = _label("", 14, Color(0.95, 0.8, 0.55))
	status.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	box.add_child(status)

	settings_page = _build_settings()
	pages.add_child(settings_page)
	help_page = _build_help()
	pages.add_child(help_page)
	_show_page("main")
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--menu-page="):       # screenshots and tests
			_show_page(a.substr(12))
	if Lang.setting("display", "fullscreen", false) and DisplayServer.get_name() != "headless":
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_FULLSCREEN)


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
		if help_page:
			for l in help_page.find_children("*", "Label", true, false):
				if l.has_meta("key"):
					l.text = "•  " + tr(l.get_meta("key"))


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


# --- milestone 8: settings and how to play --------------------------------------------------

func _show_page(which: String) -> void:
	main_page.visible = which == "main"
	settings_page.visible = which == "settings"
	help_page.visible = which == "help"


func _back_button() -> Button:
	var b := Button.new()
	b.text = "Back"
	b.set_meta("sound", "ui_back_cancel")
	b.pressed.connect(_show_page.bind("main"))
	return b


func _build_settings() -> VBoxContainer:
	var page := VBoxContainer.new()
	page.add_theme_constant_override("separation", 10)
	page.custom_minimum_size = Vector2(460, 0)
	page.add_child(_label("Settings", 26))
	for pair in [["Master", "All sound"], ["Music", "Music"], ["SFX", "Game sounds"],
			["Ambience", "Surroundings"], ["UI", "Menu sounds"]]:
		var bus: String = pair[0]
		var slider := HSlider.new()
		slider.min_value = 0.0
		slider.max_value = 1.0
		slider.step = 0.05
		slider.value = Sound.volumes[bus]
		slider.custom_minimum_size = Vector2(220, 24)
		slider.value_changed.connect(func(v): Sound.set_volume(bus, v))
		if bus == "SFX":
			slider.drag_ended.connect(func(_c): Sound.ui("fs_dirt", 0.0, "SFX"))
		var row := _row(pair[1], slider)
		row.get_child(0).custom_minimum_size = Vector2(150, 0)
		page.add_child(row)
	var full := CheckBox.new()
	full.text = "Fullscreen (F11)"
	full.button_pressed = DisplayServer.window_get_mode() == DisplayServer.WINDOW_MODE_FULLSCREEN \
		or Lang.setting("display", "fullscreen", false)
	full.toggled.connect(func(on):
		Lang.save_setting("display", "fullscreen", on)
		if DisplayServer.get_name() != "headless":
			DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_FULLSCREEN if on else DisplayServer.WINDOW_MODE_WINDOWED))
	page.add_child(full)
	var logs := Button.new()
	logs.text = "Open the log folder (for bug reports)"
	logs.pressed.connect(func(): OS.shell_open(ProjectSettings.globalize_path("user://logs")))
	page.add_child(logs)
	var shots := Button.new()
	shots.text = "Open the screenshot folder (F12 takes one)"
	shots.pressed.connect(func():
		DirAccess.make_dir_recursive_absolute("user://screenshots")
		OS.shell_open(ProjectSettings.globalize_path("user://screenshots")))
	page.add_child(shots)
	var lic := Button.new()
	lic.text = "Licences"
	lic.pressed.connect(func(): licences_requested.emit())
	page.add_child(lic)
	var version := Label.new()
	version.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
	version.text = "Kyat Ywar %s" % ProjectSettings.get_setting("application/config/version", "")
	version.add_theme_font_size_override("font_size", 13)
	version.add_theme_color_override("font_color", Color(0.7, 0.65, 0.55))
	page.add_child(version)
	page.add_child(_back_button())
	return page


func _build_help() -> VBoxContainer:
	var page := VBoxContainer.new()
	page.add_theme_constant_override("separation", 8)
	page.custom_minimum_size = Vector2(640, 0)
	page.add_child(_label("How to play", 26))
	var scroll := ScrollContainer.new()
	scroll.custom_minimum_size = Vector2(660, 500)
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	page.add_child(scroll)
	var body := VBoxContainer.new()
	body.add_theme_constant_override("separation", 8)
	scroll.add_child(body)
	var sections := [
		["Rules", [
			"One of you is the ghost, wearing a traveler's face. The rest are travelers.",
			"Travelers win by voting the ghost out. The ghost wins when there are as many ghosts as travelers, or when the third vote fails.",
			"Night: the ghost transforms (T) and grabs (E). It can take one traveler per night.",
			"Grabbed? Mash SPACE to struggle. Anyone close by can press E to pull you free.",
			"Each night three objectives are marked on the HUD. Stand at the spot and hold E to work on it. Everyone who helps finish one gets a lantern, which breaks one grab by itself.",
			"If fewer than two objectives are done by dawn, the village lanterns stay dark the next night.",
			"Hold E anywhere else to search for traces: scuffed ground where someone was grabbed, wet marks where the ghost changed form. What you find goes into your notes.",
			"At night you only see others inside your light, or from further off when their light is on or they stand under a lantern. Press L to turn your light off and hide.",
			"Each face has an ability (Q) and a passive. The ghost can use its face's ability too, and may fake it.",
			"Before the match, press Q in the village to pick one of your face's three abilities.",
			"Every face has small habits: Htet winds his film, May Thu checks her watch, Zaw taps twice, Su Lae's meter flickers, Daw Khin Mya takes off her glasses to speak, Kaung's camera light blinks. A ghost lacks them unless it copies them (G).",
			"Day: talk in the chat (Enter) or with quick chat (1–9), then vote to send someone away, or skip.",
		]],
		["Controls", [
			"WASD or arrows: move  ·  Shift: run  ·  L: light on/off  ·  M: map",
			"E: grab, pull free, or hold to work and search  ·  SPACE: struggle  ·  Q: ability",
			"Ghost only: T transform  ·  G copy the face's small habits",
			"Enter: chat  ·  1–9: quick chat  ·  Tab: watch the next player (when lost)  ·  F11: fullscreen  ·  Esc: menu",
			"Host: F5 starts the match when 3–6 players are in.",
		]],
	]
	for s in sections:
		body.add_child(_label(s[0], 18, Color(0.95, 0.85, 0.6)))
		for line in s[1]:
			var l := _label("•  " + line, 14)
			l.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
			l.set_meta("key", line)
			l.text = "•  " + tr(line)
			l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
			l.custom_minimum_size = Vector2(630, 0)
			body.add_child(l)
	page.add_child(_back_button())
	return page
