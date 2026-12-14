class_name StoryPlayer
extends CanvasLayer
## Story images with subtitles (milestone 7), from
## docs/story/cutscene_storyboard_v0.1.md and art/2d/story/story_notes.md.
##
## - The intro (12 images) plays once on first launch and can be replayed
##   from the menu.
## - Match framing images play at fixed moments (sent by the host, see match.gd).
## - Each image fades in, holds, fades out. Click, Enter or Space: next image.
##   Esc: skip the rest.
## - MATCH_BANISH, MATCH_CAUGHT and TRAVELERS_WIN_A get the player's vote
##   portrait printed into the picture, fading like a water-damaged photo.
## The images have no text; subtitles are drawn in the dark bottom band.

signal finished

const STORY := "res://assets/story/"
const FADE := 0.45
const INTRO := ["INTRO_01", "INTRO_02", "INTRO_03", "INTRO_04", "INTRO_05", "INTRO_06",
	"INTRO_07", "INTRO_08", "INTRO_09", "INTRO_10", "INTRO_11", "INTRO_12"]
## Where the portrait print goes (1280x720 space, from story_notes.md):
## centre, scale of the 176x216 framed print, tilt (degrees), fade from/to, ripple.
const PRINTS := {
	"MATCH_BANISH": {"centre": Vector2(330, 215), "scale": 1.0, "tilt": -3.0, "fade": [0.0, 0.6], "ripple": 0.0},
	"MATCH_CAUGHT": {"centre": Vector2(640, 500), "scale": 0.83, "tilt": 4.0, "fade": [0.1, 0.6], "ripple": 1.0},
	"TRAVELERS_WIN_A": {"centre": Vector2(1120, 270), "scale": 1.0, "tilt": 6.0, "fade": [0.0, 1.0], "ripple": 0.0},
}

var image: TextureRect
var band: ColorRect
var line1: Label
var line2: Label
var skip_hint: Label
var print_box: Control
var print_mat: ShaderMaterial
var root: Control

var _queue: Array = []
var _shot: Dictionary = {}
var _t := 0.0
var _secs := 0.0


func _ready() -> void:
	layer = 30
	root = Control.new()
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_STOP
	root.gui_input.connect(_on_click)
	root.modulate.a = 0.0
	add_child(root)
	var black := ColorRect.new()
	black.color = Color.BLACK
	black.set_anchors_preset(Control.PRESET_FULL_RECT)
	black.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(black)
	image = TextureRect.new()
	image.set_anchors_preset(Control.PRESET_FULL_RECT)
	image.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	image.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	image.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(image)

	print_mat = ShaderMaterial.new()
	print_mat.shader = load("res://shaders/photo_fade.gdshader")
	print_box = Control.new()
	print_box.size = Vector2(176, 216)
	print_box.pivot_offset = Vector2(88, 108)
	print_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	image.add_child(print_box)
	var portrait := TextureRect.new()
	portrait.name = "Portrait"
	portrait.position = Vector2(10, 10)
	portrait.size = Vector2(154, 189)
	portrait.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	portrait.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	portrait.material = print_mat
	print_box.add_child(portrait)
	var frame := TextureRect.new()
	frame.texture = load("res://assets/ui/vote/portrait_frame_normal.png")
	frame.material = print_mat
	print_box.add_child(frame)

	# Subtitles sit in the image's darkened bottom fifth.
	band = ColorRect.new()
	band.color = Color(0, 0, 0, 0.35)
	band.anchor_left = 0.0
	band.anchor_right = 1.0
	band.anchor_top = 0.8
	band.anchor_bottom = 1.0
	band.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(band)
	var box := VBoxContainer.new()
	box.set_anchors_preset(Control.PRESET_FULL_RECT)
	box.alignment = BoxContainer.ALIGNMENT_CENTER
	box.add_theme_constant_override("separation", 4)
	box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	band.add_child(box)
	line1 = _sub(22, Color(1, 0.96, 0.88))
	line2 = _sub(18, Color(0.88, 0.84, 0.76))
	box.add_child(line1)
	box.add_child(line2)
	skip_hint = Label.new()
	skip_hint.set_anchors_preset(Control.PRESET_TOP_RIGHT)
	skip_hint.grow_horizontal = Control.GROW_DIRECTION_BEGIN
	skip_hint.position = Vector2(-16, 12)
	skip_hint.add_theme_font_size_override("font_size", 13)
	skip_hint.add_theme_color_override("font_color", Color(1, 1, 1, 0.55))
	root.add_child(skip_hint)
	visible = false


func is_playing() -> bool:
	return visible


## The id of the image on screen ("" when none).
func current_id() -> String:
	return str(_shot.get("id", ""))


func play_intro() -> void:
	var seq := []
	for id in INTRO:
		seq.append({"id": id, "secs": 7.0})
	play(seq)


## seq: [{"id", "secs", "name"?, "role"?, "portrait"?}, ...]. Adds to the queue.
func play(seq: Array) -> void:
	for s in seq:
		if ResourceLoader.exists(STORY + str(s.id).to_lower() + ".png"):
			_queue.append(s)
	if _shot.is_empty():
		_next()


func skip_all() -> void:
	_queue.clear()
	_next()


func _next() -> void:
	if _queue.is_empty():
		_shot = {}
		visible = false
		root.modulate.a = 0.0
		finished.emit()
		return
	_shot = _queue.pop_front()
	_t = 0.0
	_secs = float(_shot.get("secs", 5.0))
	visible = true
	image.texture = load(STORY + str(_shot.id).to_lower() + ".png")
	_show_lines()
	var face: String = _shot.get("portrait", "")
	var p: Dictionary = PRINTS.get(_shot.id, {})
	print_box.visible = not face.is_empty() and not p.is_empty() \
		and ResourceLoader.exists("res://assets/portraits/%s.png" % face)
	if print_box.visible:
		(print_box.get_node("Portrait") as TextureRect).texture = load("res://assets/portraits/%s.png" % face)
		print_box.scale = Vector2.ONE * p.scale
		print_box.rotation_degrees = p.tilt
		print_box.position = p.centre - print_box.pivot_offset
		print_mat.set_shader_parameter("ripple", p.ripple)
		print_mat.set_shader_parameter("fade", p.fade[0])


func _show_lines() -> void:
	if _shot.is_empty():
		return
	var name: String = _shot.get("name", "")
	var role: String = _shot.get("role", "")
	line1.text = Lang.story_line(_shot.id, 1, name, role)
	line2.text = Lang.story_line(_shot.id, 2, name, role)
	skip_hint.text = tr("Click: next  ·  Esc: skip")


func _process(delta: float) -> void:
	if _shot.is_empty():
		return
	_t += delta
	# Fade in, hold, fade out; the next image fades in from black.
	root.modulate.a = clampf(minf(_t / FADE, (_secs - _t) / FADE), 0.0, 1.0)
	if print_box.visible:
		var p: Dictionary = PRINTS[_shot.id]
		var k := clampf(_t / maxf(1.0, _secs - FADE), 0.0, 1.0)
		print_mat.set_shader_parameter("fade", lerpf(p.fade[0], p.fade[1], k))
	if _t >= _secs:
		_next()


func _on_click(event: InputEvent) -> void:
	if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		_advance()


func _input(event: InputEvent) -> void:
	if not visible:
		return
	if event.is_action_pressed("ui_cancel"):
		skip_all()
		get_viewport().set_input_as_handled()
	elif event.is_action_pressed("ui_accept"):
		_advance()
		get_viewport().set_input_as_handled()


## Jump to the fade-out of the current image.
func _advance() -> void:
	if _t < _secs - FADE:
		_t = maxf(_secs - FADE, FADE)


func _notification(what: int) -> void:
	if what == NOTIFICATION_TRANSLATION_CHANGED and line1 != null:
		_show_lines()


func _sub(size: int, color: Color) -> Label:
	var l := Label.new()
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.8))
	l.add_theme_constant_override("outline_size", 5)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return l
