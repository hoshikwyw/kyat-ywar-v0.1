class_name Player
extends CharacterBody2D
## A traveler on the 2D village map.
## Builds its body and prop animations from the sprite-kit strips in
## res://assets/characters/<id>/<day|night>/ (160x192 frames, 10 fps,
## idle/walk/run x down/up/left/right). 8-direction movement, 4-direction art.

const FRAME := Vector2i(160, 192)
const FPS := 10.0
const ANIMS := ["idle", "walk", "run"]
const DIRS := ["down", "up", "left", "right"]

@export var char_id := "htet"
@export var walk_speed := 150.0
@export var run_speed := 240.0

var night := true
var light_on := true
var facing := "down"
var anim := "idle"
## Scripted walk for testing and screenshots (start the game with: -- --autowalk).
var autopilot := false

var body: AnimatedSprite2D
var prop: AnimatedSprite2D
var lights: Array[PointLight2D] = []
## 1.0 = normal light radius; dark zones (River Path, Forest Edge) lower it.
var light_radius := 1.0
var _light_k := 1.0
const LIGHT_SCALE := 1.5

var _auto_t := 0.0
static var _frames_cache := {}


func _ready() -> void:
	motion_mode = CharacterBody2D.MOTION_MODE_FLOATING
	var shape := CollisionShape2D.new()
	var circle := CircleShape2D.new()
	circle.radius = 14.0
	shape.shape = circle
	add_child(shape)

	body = AnimatedSprite2D.new()
	prop = AnimatedSprite2D.new()
	add_child(body)
	add_child(prop)  # props (camera, bag, lamp) draw over the body

	# Hand-held light (phone torch / lamp), carried at chest height.
	lights = Lighting.add_light(self, Vector2(0, -70), LIGHT_SCALE, 1.15, Color(1.0, 0.9, 0.75))

	autopilot = "--autowalk" in OS.get_cmdline_user_args()
	_apply_variant()


func set_night(value: bool) -> void:
	night = value
	_apply_variant()


func toggle_light() -> void:
	light_on = not light_on
	_update_light()


func _update_light() -> void:
	for l in lights:
		l.enabled = night and light_on


func _apply_variant() -> void:
	if body == null:
		return
	var variant := "night" if night else "day"
	var prefix := char_id + ("_night" if night else "")
	var base := "res://assets/characters/%s/%s/" % [char_id, variant]
	body.sprite_frames = _frames(base, prefix + "_body")
	prop.sprite_frames = _frames(base, prefix + "_prop")
	# Put the feet (lowest opaque pixel of the idle frame) on the node origin,
	# so Y-sort and collision line up with where the character stands.
	var feet := _feet_row(body.sprite_frames)
	for s in [body, prop]:
		s.centered = true
		s.offset = Vector2(0, FRAME.y / 2.0 - feet)
	_update_light()
	_play(true)


func _frames(base: String, prefix: String) -> SpriteFrames:
	var key := base + prefix
	if _frames_cache.has(key):
		return _frames_cache[key]
	var sf := SpriteFrames.new()
	sf.remove_animation("default")
	for a in ANIMS:
		for d in DIRS:
			var path := "%s%s_%s-%s_%s-strip.png" % [base, prefix, a, a, d]
			if not ResourceLoader.exists(path):
				push_warning("Missing strip: " + path)
				continue
			var tex: Texture2D = load(path)
			var anim_name: String = a + "_" + d
			sf.add_animation(anim_name)
			sf.set_animation_speed(anim_name, FPS)
			sf.set_animation_loop(anim_name, true)
			for i in int(tex.get_width() / FRAME.x):
				var at := AtlasTexture.new()
				at.atlas = tex
				at.region = Rect2(i * FRAME.x, 0, FRAME.x, FRAME.y)
				sf.add_frame(anim_name, at)
	_frames_cache[key] = sf
	return sf


func _feet_row(sf: SpriteFrames) -> float:
	if not sf.has_animation("idle_down"):
		return FRAME.y
	var at: AtlasTexture = sf.get_frame_texture("idle_down", 0)
	var img := at.atlas.get_image()
	if img == null:
		return FRAME.y
	if img.is_compressed():
		img.decompress()
	for y in range(FRAME.y - 1, -1, -1):
		for x in range(0, FRAME.x, 2):
			if img.get_pixel(x, y).a > 0.5:
				return y + 1.0
	return FRAME.y


func _physics_process(delta: float) -> void:
	_light_k = move_toward(_light_k, light_radius, delta * 0.8)
	for l in lights:
		l.texture_scale = LIGHT_SCALE * _light_k
	var input := _read_input(delta)
	var running := Input.is_action_pressed("run") or (autopilot and fmod(_auto_t, 12.0) > 8.0)
	velocity = input * (run_speed if running else walk_speed)
	move_and_slide()

	if input.length() > 0.1:
		if absf(input.x) >= absf(input.y):
			facing = "right" if input.x > 0 else "left"
		else:
			facing = "down" if input.y > 0 else "up"
		anim = "run" if running else "walk"
	else:
		anim = "idle"
	_play()


func _read_input(delta: float) -> Vector2:
	if autopilot:
		_auto_t += delta
		# Walk a slow loop with short stops, so every direction gets shown.
		var t := fmod(_auto_t, 12.0)
		if t < 1.0:
			return Vector2.ZERO
		var ang := (t - 1.0) / 11.0 * TAU
		return Vector2(cos(ang), sin(ang)).normalized()
	return Input.get_vector("move_left", "move_right", "move_up", "move_down")


func _play(force := false) -> void:
	var want := anim + "_" + facing
	if force or body.animation != want:
		body.play(want)
		if prop.sprite_frames and prop.sprite_frames.has_animation(want):
			prop.play(want)
	# Keep the prop layer on the same frame as the body.
	if prop.animation == body.animation:
		prop.set_frame_and_progress(body.frame, body.frame_progress)
