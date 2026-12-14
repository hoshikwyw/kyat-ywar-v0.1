class_name CreditsScreen
extends CanvasLayer
## Milestone 9: the credits, scrolling over the photo album (art/2d/ui/credits,
## docs/credits/CREDITS_v0.1.md), with the "credits" music. The text comes from
## res://data/credits.txt; Burmese first, English below. Ends on the group
## photo, the closing line and "thank you for playing".
## Also the Licences page (fonts, Godot and its parts), reachable from here
## and from Settings.

signal closed

const KIT := "res://assets/ui/credits/"
const FILE := "res://data/credits.txt"
const SCROLL_TIME := 105.0      # the credits track is about two minutes
const COLUMN_X := 380.0
const COLUMN_W := 520.0
const GOLD := Color(0.95, 0.85, 0.6)
const CREAM := Color(1, 0.95, 0.85)
const MUTED := Color(0.78, 0.72, 0.62)

var playing := false
var root: Control
var bg: TextureRect
var scroller: Control
var column: VBoxContainer
var ending: Control
var photo: TextureRect
var photo_faded: TextureRect
var closing: VBoxContainer
var thanks: TextureRect
var licences: Control
var licence_text: TextEdit
var skip_label: Label
var lic_btn: Button

var _t := 0.0
var _speed := 40.0
var _end_t := -1.0
var _licences_only := false


func _ready() -> void:
	layer = 26
	visible = false
	root = Control.new()
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_STOP
	add_child(root)
	var black := ColorRect.new()
	black.color = Color.BLACK
	black.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.add_child(black)
	bg = TextureRect.new()
	bg.texture = load(KIT + "credits_album_bg_tile_1280.png")
	bg.stretch_mode = TextureRect.STRETCH_TILE
	bg.size = Vector2(1280, 1440)
	root.add_child(bg)
	var backing := TextureRect.new()
	backing.texture = load(KIT + "text_column_backing.png")
	backing.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	backing.stretch_mode = TextureRect.STRETCH_SCALE
	backing.position = Vector2(360, 0)
	backing.size = Vector2(560, 720)
	root.add_child(backing)
	scroller = Control.new()
	scroller.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(scroller)

	# The ending: the six travelers at dawn, then the faded print.
	ending = Control.new()
	ending.set_anchors_preset(Control.PRESET_FULL_RECT)
	ending.mouse_filter = Control.MOUSE_FILTER_IGNORE
	ending.modulate.a = 0.0
	root.add_child(ending)
	photo = _full(KIT + "credits_group_photo_framed_1280.png")
	ending.add_child(photo)
	photo_faded = _full(KIT + "credits_group_photo_faded_1280.png")
	photo_faded.modulate.a = 0.0
	ending.add_child(photo_faded)
	closing = VBoxContainer.new()
	closing.position = Vector2(0, 600)
	closing.size = Vector2(1280, 90)
	closing.add_child(_line("ဒီရွာကို မမေ့ကြပါနဲ့။", 28, CREAM))
	closing.add_child(_line("Don't forget this village.", 18, MUTED))
	ending.add_child(closing)
	thanks = TextureRect.new()
	thanks.texture = load(KIT + "thanks_plate.png")
	thanks.position = Vector2(320, 260)
	thanks.modulate.a = 0.0
	var tb := VBoxContainer.new()
	tb.alignment = BoxContainer.ALIGNMENT_CENTER
	tb.size = Vector2(640, 160)
	tb.add_child(_line("ကစားပေးလို့ ကျေးဇူးတင်ပါတယ်", 24, CREAM))
	tb.add_child(_line("Thank you for playing", 16, MUTED))
	thanks.add_child(tb)
	ending.add_child(thanks)

	var skip := TextureButton.new()
	skip.texture_normal = load(KIT + "btn_skip_normal.png")
	skip.texture_hover = load(KIT + "btn_skip_hover.png")
	skip.texture_pressed = load(KIT + "btn_skip_pressed.png")
	skip.position = Vector2(1060, 652)
	skip.set_meta("sound", "ui_back_cancel")
	skip.pressed.connect(close)
	root.add_child(skip)
	skip_label = Label.new()
	skip_label.position = Vector2(56, 0)
	skip_label.size = Vector2(130, 48)
	skip_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	skip_label.add_theme_color_override("font_color", CREAM)
	skip_label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	skip.add_child(skip_label)
	lic_btn = Button.new()
	lic_btn.text = "Licences"
	lic_btn.position = Vector2(20, 662)
	lic_btn.pressed.connect(show_licences)
	root.add_child(lic_btn)
	_build_licences()


func _full(path: String) -> TextureRect:
	var t := TextureRect.new()
	t.texture = load(path)
	t.set_anchors_preset(Control.PRESET_FULL_RECT)
	t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return t


func _line(text: String, size: int, color: Color) -> Label:
	var l := Label.new()
	l.text = text
	l.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.add_theme_color_override("font_outline_color", Color(0.08, 0.06, 0.04))
	l.add_theme_constant_override("outline_size", 4)
	return l


# --- the scrolling column --------------------------------------------------------------

func _build_column() -> void:
	for c in scroller.get_children():
		c.queue_free()
	column = VBoxContainer.new()
	column.position = Vector2(COLUMN_X, 0)
	column.custom_minimum_size = Vector2(COLUMN_W, 0)
	column.add_theme_constant_override("separation", 6)
	column.mouse_filter = Control.MOUSE_FILTER_IGNORE
	scroller.add_child(column)
	var logo := TextureRect.new()
	logo.texture = load("res://assets/ui/menu/logo_kyat_ywar.png")
	logo.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	logo.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	logo.custom_minimum_size = Vector2(COLUMN_W, 180)
	column.add_child(logo)
	var first := true
	for raw in _read_lines():
		var line: String = raw.strip_edges()
		if line.is_empty() or line.begins_with("#"):
			continue
		if line.begins_with("=="):
			var parts := line.substr(2).split("|")
			if not first:
				_gap(18)
				var div := TextureRect.new()
				div.texture = load(KIT + "credits_divider.png")
				div.stretch_mode = TextureRect.STRETCH_KEEP_CENTERED
				div.custom_minimum_size = Vector2(COLUMN_W, 24)
				column.add_child(div)
			first = false
			_gap(10)
			column.add_child(_header(parts[1].strip_edges() if parts.size() > 1 else "", parts[0].strip_edges()))
			_gap(4)
		elif line.begins_with("my:"):
			column.add_child(_line(line.substr(3).strip_edges(), 19, CREAM))
		elif line.begins_with("en:"):
			column.add_child(_line(line.substr(3).strip_edges(), 14, MUTED))
		else:
			column.add_child(_line(line, 18, CREAM))
	_gap(60)


func _read_lines() -> PackedStringArray:
	var f := FileAccess.open(FILE, FileAccess.READ)
	if f == null:
		push_warning("Credits file missing: " + FILE)
		return PackedStringArray()
	return f.get_as_text().split("\n")


func _gap(h: float) -> void:
	var c := Control.new()
	c.custom_minimum_size = Vector2(0, h)
	column.add_child(c)


## A section title on the ribbon: Burmese, with the English below.
func _header(my: String, en: String) -> Control:
	var plate := NinePatchRect.new()
	plate.texture = load(KIT + "credits_header_plate.png")
	plate.patch_margin_left = 36
	plate.patch_margin_right = 36
	plate.custom_minimum_size = Vector2(COLUMN_W, 72)
	var box := VBoxContainer.new()
	box.alignment = BoxContainer.ALIGNMENT_CENTER
	box.size = Vector2(COLUMN_W, 72)
	box.add_theme_constant_override("separation", -2)
	plate.add_child(box)
	if my != en:
		box.add_child(_line(my, 19, GOLD))
	box.add_child(_line(en, 13 if my != en else 19, MUTED if my != en else GOLD))
	return plate


## Memory photos beside the column, left and right, as the credits scroll.
func _place_photos() -> void:
	var h := column.size.y
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	for i in 10:
		var p := TextureRect.new()
		p.texture = load(KIT + "memory_photo_%d.png" % (i + 1))
		p.scale = Vector2.ONE * 0.85
		p.pivot_offset = Vector2(160, 120)
		p.rotation_degrees = rng.randf_range(-6.0, 6.0)
		var left := i % 2 == 0
		p.position = Vector2((50.0 if left else 910.0) + rng.randf_range(-10, 10), 260.0 + i * (h - 300.0) / 10.0)
		p.mouse_filter = Control.MOUSE_FILTER_IGNORE
		scroller.add_child(p)


# --- playing -----------------------------------------------------------------------------

func play() -> void:
	_licences_only = false
	licences.visible = false
	_build_column()
	_t = 0.0
	_end_t = -1.0
	ending.modulate.a = 0.0
	photo_faded.modulate.a = 0.0
	thanks.modulate.a = 0.0
	closing.modulate.a = 1.0
	scroller.position.y = 720.0
	skip_label.text = tr("Skip")
	visible = true
	playing = true
	await get_tree().process_frame
	await get_tree().process_frame
	_place_photos()
	_speed = maxf(30.0, (column.size.y + 720.0) / SCROLL_TIME)


func close() -> void:
	if not visible:
		return
	visible = false
	playing = false
	closed.emit()


func _process(delta: float) -> void:
	if not visible or not playing or column == null:
		return
	var fast := Input.is_action_pressed("ui_accept") or Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT)
	var step := delta * (4.0 if fast and _end_t < 0.0 else 1.0)
	_t += step
	scroller.position.y = 720.0 - _t * _speed
	bg.position.y = -fmod(_t * _speed * 0.5, 720.0)
	if _end_t < 0.0 and scroller.position.y + column.size.y < 0.0:
		_end_t = 0.0
	if _end_t >= 0.0:
		_end_t += delta
		ending.modulate.a = clampf(_end_t / 2.5, 0.0, 1.0)
		photo_faded.modulate.a = clampf((_end_t - 8.0) / 3.0, 0.0, 1.0)
		closing.modulate.a = 1.0 - clampf((_end_t - 10.0) / 1.0, 0.0, 1.0)
		thanks.modulate.a = clampf((_end_t - 11.0) / 1.5, 0.0, 1.0)


func _input(event: InputEvent) -> void:
	if not visible:
		return
	if event.is_action_pressed("ui_cancel"):
		if licences.visible and not _licences_only:
			licences.visible = false
		else:
			close()
		get_viewport().set_input_as_handled()
	elif _end_t > 12.0 and event is InputEventMouseButton and event.pressed and not licences.visible:
		close()


func _notification(what: int) -> void:
	if what == NOTIFICATION_TRANSLATION_CHANGED and skip_label:
		skip_label.text = tr("Skip")


# --- licences ---------------------------------------------------------------------------

## Opens only the Licences page (from Settings).
func open_licences() -> void:
	visible = true
	playing = false
	_licences_only = true
	show_licences()


func show_licences() -> void:
	licence_text.text = licence_document()
	licence_text.scroll_vertical = 0
	licences.visible = true


func _build_licences() -> void:
	licences = ColorRect.new()
	(licences as ColorRect).color = Color(0.06, 0.05, 0.04, 0.97)
	licences.set_anchors_preset(Control.PRESET_FULL_RECT)
	licences.visible = false
	root.add_child(licences)
	var title := Label.new()
	title.text = "Licences"
	title.position = Vector2(40, 20)
	title.add_theme_font_size_override("font_size", 26)
	title.add_theme_color_override("font_color", GOLD)
	licences.add_child(title)
	licence_text = TextEdit.new()
	licence_text.editable = false
	licence_text.wrap_mode = TextEdit.LINE_WRAPPING_BOUNDARY
	licence_text.position = Vector2(40, 70)
	licence_text.size = Vector2(1200, 580)
	licence_text.add_theme_font_size_override("font_size", 13)
	licences.add_child(licence_text)
	var back := Button.new()
	back.text = "Close"
	back.position = Vector2(40, 664)
	back.set_meta("sound", "ui_back_cancel")
	back.pressed.connect(func():
		if _licences_only:
			close()
		else:
			licences.visible = false)
	licences.add_child(back)


## Every notice the release must carry: the fonts (SIL OFL), Godot Engine (MIT)
## and the third-party parts inside Godot, from the engine itself, so it always
## matches the Godot version the game was exported with.
static func licence_document() -> String:
	var out := PackedStringArray()
	out.append("Kyat Ywar includes the following software and fonts, under these licences.")
	out.append("")
	out.append("=== Fonts: Noto Sans, Noto Sans Myanmar ===")
	for f in ["res://assets/fonts/OFL-NotoSans.txt", "res://assets/fonts/OFL-NotoSansMyanmar.txt"]:
		var file := FileAccess.open(f, FileAccess.READ)
		if file:
			out.append(file.get_as_text())
			out.append("")
	out.append("=== Godot Engine ===")
	out.append("This game uses Godot Engine, available under the following license:")
	out.append("")
	out.append(Engine.get_license_text())
	out.append("")
	out.append("=== Third-party components of Godot Engine ===")
	for c in Engine.get_copyright_info():
		out.append("")
		out.append("- " + str(c.get("name", "")))
		for part in c.get("parts", []):
			for line in part.get("copyright", []):
				out.append("  © " + str(line))
			out.append("  License: " + str(part.get("license", "")))
	out.append("")
	out.append("=== Licence texts ===")
	var info: Dictionary = Engine.get_license_info()
	var names := info.keys()
	names.sort()
	for n in names:
		out.append("")
		out.append("--- " + str(n) + " ---")
		out.append(str(info[n]))
	return "\n".join(out)
