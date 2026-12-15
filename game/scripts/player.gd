class_name Player
extends CharacterBody2D
## A traveler on the 2D village map.
## Builds its body and prop animations from the sprite-kit strips in
## res://assets/characters/<id>/<day|night>/ (160x192 frames, 10 fps,
## idle/walk/run x down/up/left/right). 8-direction movement, 4-direction art.
##
## Multiplayer: the peer that owns this traveler (its multiplayer authority)
## reads input and moves it; a MultiplayerSynchronizer shares sync_pos, facing,
## anim and light_on with everyone else, who draw it smoothed.
## Players are on collision layer 2 and only collide with the world (layer 1),
## so travelers can walk through each other.

const FRAME := Vector2i(160, 192)
const FPS := 10.0
const ANIMS := ["idle", "walk", "run"]
const DIRS := ["down", "up", "left", "right"]
const GHOST_ANIMS := ["idle_float", "move", "catch_hold"]
const GHOST_ANIM_FOR := {"idle": "idle_float", "walk": "move", "run": "move", "hold": "catch_hold"}

@export var char_id := "htet"
@export var walk_speed := 150.0
@export var run_speed := 240.0

var night := true
var light_on := true
var facing := "down"
var anim := "idle"
## Shown above the head in multiplayer.
var display_name := ""
## Position shared over the network (the owner writes it, others follow it).
var sync_pos := Vector2.ZERO
## The ghost's night form: the traveler body is gone from the map (the
## alibi mechanic) and the ghost sprite is drawn instead. Synced to everyone.
var ghost_form := false
## Set by the match: no movement (vote, a catch hold, transforming...).
var frozen := false
## Set by the match: this traveler is being held (shakes).
var held := false
var tag: Label
## Test bots steer with this instead of the keyboard.
var steer := Vector2.ZERO
var _shown_ghost := false
## Milestone 6. Seconds of Zaw's Second wind left (local, set by the host).
var boost_t := 0.0
const BOOST := 1.6
## Set by the match each frame: shaken travelers' lights flicker.
var shaken := false
## The face's small habits (Kaung's blinking camera light, Zaw's two taps).
## Always on for travelers; a ghost wearing the face has to switch it on (G).
## Synced, because everyone sees it.
var tell_on := true
var _led: ColorRect
var _led_t := 0.0
## Milestone 11: the other habits (Htet's film, May Thu's watch, Su Lae's meter),
## an ability speed factor (set by the village for your own traveler), Kaung's
## Duck (set for everyone) and Vault.
var speed_k := 1.0
var ducking := false
var _habit_t := 0.0
var _watch: Label
var _meter: Node2D
var _meter_t := 0.0
var _vaulting := false
var wish := Vector2.ZERO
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
## Milestone 8: footsteps. The village sets this: Callable(pos) -> [surface, dark]
## (surface = dirt, grass, mud, brick; dark = in a dark zone, where steps carry further).
static var surface_at: Callable
var _step_t := 0.0
## Milestone 8: how much of this traveler the local player can see (vision mask).
var seen := 1.0


## The synchronizer must exist before the traveler enters the tree, so the
## spawner can set its authority (set_multiplayer_authority(id, true)).
func _init() -> void:
	var sync := MultiplayerSynchronizer.new()
	sync.name = "Sync"
	var cfg := SceneReplicationConfig.new()
	for prop_name in [":sync_pos", ":facing", ":anim", ":light_on", ":ghost_form", ":tell_on"]:
		cfg.add_property(NodePath(prop_name))
		cfg.property_set_spawn(NodePath(prop_name), true)
		if prop_name != ":sync_pos":
			cfg.property_set_replication_mode(NodePath(prop_name), SceneReplicationConfig.REPLICATION_MODE_ON_CHANGE)
	sync.replication_config = cfg
	sync.replication_interval = 1.0 / 30.0
	add_child(sync)


func _ready() -> void:
	motion_mode = CharacterBody2D.MOTION_MODE_FLOATING
	collision_layer = 2
	collision_mask = 1
	sync_pos = position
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

	if not display_name.is_empty():
		tag = Label.new()
		tag.text = display_name
		tag.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		tag.size = Vector2(200, 20)
		tag.position = Vector2(-100, -178)
		tag.add_theme_font_size_override("font_size", 14)
		tag.add_theme_color_override("font_color", Color(1, 0.95, 0.85))
		tag.add_theme_color_override("font_outline_color", Color(0.1, 0.07, 0.05))
		tag.add_theme_constant_override("outline_size", 5)
		tag.light_mask = Lighting.PROP_LAYER   # readable in light, hidden in the dark
		tag.z_index = 1           # under roofs and canopies, so tags never give away a hiding spot
		add_child(tag)

	if char_id == "kaung":
		# The action camera's recording light on his bag strap. Unshaded: a
		# small red dot that shows even in the dark.
		_led = ColorRect.new()
		_led.size = Vector2(3, 3)
		_led.color = Color(1.0, 0.12, 0.08)
		var mat := CanvasItemMaterial.new()
		mat.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
		_led.material = mat
		add_child(_led)
	_build_habits()
	_habit_t = randf_range(8.0, 30.0)

	autopilot = is_local() and "--autowalk" in OS.get_cmdline_user_args()
	if is_local() and "--nolight" in OS.get_cmdline_user_args():   # testing the vision mask
		light_on = false
	_apply_variant()


## True on the computer that controls this traveler.
func is_local() -> bool:
	return is_multiplayer_authority()


func set_night(value: bool) -> void:
	night = value
	_apply_variant()


func toggle_light() -> void:
	if is_local():
		light_on = not light_on
		_update_light()


func _update_light() -> void:
	for l in lights:
		l.enabled = night and light_on and not ghost_form


func _apply_variant() -> void:
	if body == null:
		return
	_shown_ghost = ghost_form
	if ghost_form:
		body.sprite_frames = _frames("res://assets/characters/ghost/", "ghost_body", GHOST_ANIMS)
		prop.visible = false
	else:
		var variant := "night" if night else "day"
		var prefix := char_id + ("_night" if night else "")
		var base := "res://assets/characters/%s/%s/" % [char_id, variant]
		body.sprite_frames = _frames(base, prefix + "_body", ANIMS)
		prop.sprite_frames = _frames(base, prefix + "_prop", ANIMS)
		prop.visible = true
	if tag:
		tag.visible = not ghost_form
	# Put the feet (lowest opaque pixel of the idle frame) on the node origin,
	# so Y-sort and collision line up with where the character stands.
	var feet := _feet_row(body.sprite_frames)
	for s in [body, prop]:
		s.centered = true
		s.offset = Vector2(0, FRAME.y / 2.0 - feet)
	_update_light()
	_play(true)


func _frames(base: String, prefix: String, anims: Array) -> SpriteFrames:
	var key := base + prefix
	if _frames_cache.has(key):
		return _frames_cache[key]
	var sf := SpriteFrames.new()
	sf.remove_animation("default")
	for a in anims:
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
	var first: String = sf.get_animation_names()[0] if sf.get_animation_names().size() > 0 else ""
	if first.is_empty():
		return FRAME.y
	var at: AtlasTexture = sf.get_frame_texture(first, 0)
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
	# Shaken: the light flickers (everyone sees it; it never shows a team).
	var flicker := 1.0
	if shaken and randf() < 0.25:
		flicker = randf_range(0.15, 0.8)
	for l in lights:
		l.texture_scale = LIGHT_SCALE * _light_k
		l.energy = 1.15 * flicker
	_update_led(delta)
	_update_habits(delta)
	body.scale.y = move_toward(body.scale.y, 0.78 if ducking else 1.0, delta * 3.0)
	prop.scale.y = body.scale.y
	_footsteps(delta)
	if not is_local():
		_follow_network(delta)
		return
	if ghost_form != _shown_ghost:
		_apply_variant()
		_update_light()
	if _vaulting:
		sync_pos = position
		_play()
		return
	var input := Vector2.ZERO if frozen else _read_input(delta)
	var running := Input.is_action_pressed("run") or (autopilot and fmod(_auto_t, 12.0) > 8.0)
	boost_t = maxf(0.0, boost_t - delta)
	if boost_t > 0.0:
		running = true
	velocity = input * (run_speed * (BOOST if boost_t > 0.0 else 1.0) if running else walk_speed) * speed_k
	wish = velocity          # milestone 12: doors use where you are trying to go
	move_and_slide()

	if input.length() > 0.1:
		if absf(input.x) >= absf(input.y):
			facing = "right" if input.x > 0 else "left"
		else:
			facing = "down" if input.y > 0 else "up"
		anim = "run" if running else "walk"
	else:
		anim = "idle"
	if held and ghost_form:
		anim = "hold"
	sync_pos = position
	_play()


## Remote travelers: glide to the shared position, show the shared state.
var _last_light := true
func _follow_network(delta: float) -> void:
	if position.distance_to(sync_pos) > 256.0:
		position = sync_pos          # too far behind (or just spawned): jump
	else:
		position = position.lerp(sync_pos, clampf(delta * 14.0, 0.0, 1.0))
	if ghost_form != _shown_ghost:
		_apply_variant()
		_update_light()
	if light_on != _last_light:
		_last_light = light_on
		_update_light()
	_play()


## Kaung's camera light: blinks when the habit is on (a real Kaung), steady
## when a ghost wearing his face hasn't switched it on.
func _update_led(delta: float) -> void:
	if _led == null:
		return
	_led_t += delta
	var spots := {"down": Vector2(8, -105), "left": Vector2(-5, -105), "right": Vector2(3, -105)}
	_led.visible = not ghost_form and spots.has(facing) and (not tell_on or fmod(_led_t, 1.2) < 0.6)
	_led.position = spots.get(facing, Vector2.ZERO) + Vector2(body.position.x, 0)


func _read_input(delta: float) -> Vector2:
	if steer != Vector2.ZERO:
		return steer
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
	var a := anim
	if ghost_form:
		a = GHOST_ANIM_FOR.get(anim, "idle_float")
	elif anim == "hold":
		a = "idle"
	var want := a + "_" + facing
	# Shake while held by the ghost.
	body.position.x = randf_range(-3.0, 3.0) if (held and not ghost_form) else 0.0
	prop.position.x = body.position.x
	prop.position.y = body.position.y
	if force or body.animation != want:
		body.play(want)
		if prop.sprite_frames and prop.sprite_frames.has_animation(want):
			prop.play(want)
	# Keep the prop layer on the same frame as the body.
	if prop.animation == body.animation:
		prop.set_frame_and_progress(body.frame, body.frame_progress)


## One footstep sound every 0.43 s walking, 0.3 s running, on the ground
## under the feet. Everyone hears everyone's steps (also in the dark, where
## you can't see who it is); dark zones carry them further.
func _footsteps(delta: float) -> void:
	if not visible or ghost_form or not (anim == "walk" or anim == "run"):
		_step_t = 0.12
		return
	_step_t -= delta
	if _step_t > 0.0:
		return
	var running := anim == "run"
	_step_t = 0.3 if running else 0.43
	var info: Array = surface_at.call(position) if surface_at.is_valid() else ["dirt", false]
	var surface: String = info[0]
	var name := "fs_" + surface
	var db := -4.0 if running else -8.0
	if surface == "dirt":
		if running:
			name = "fs_dirt_run"
		elif char_id == "zaw" or char_id == "daw_khin_mya":
			name = "fs_dirt_slipper"
	if char_id == "kaung" and not running:
		db -= 5.0          # light feet
	var reach := 700.0
	if info[1]:
		db += 3.5
		reach = 1000.0
	Sound.at(name, position, db, reach, 0.06)


# --- milestone 11: habits (the subtle tells) and Vault ----------------------------------------

## Habits everyone can notice. A real traveler always has them; a ghost wearing
## the face only when it copies them (G, tell_on). See each character file's
## "If a ghost wears this face":
## - Htet winds his film on every half minute or so (a ghost's camera never needs it).
## - May Thu checks her watch now and then (a ghost's watch shows no time).
## - Su Lae's signal meter flickers with noise (a ghost's lies flat).
## - Daw Khin Mya takes her glasses off to speak (village.gd, speech bubbles).
func _build_habits() -> void:
	var mat := CanvasItemMaterial.new()
	mat.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
	if char_id == "may_thu":
		_watch = Label.new()
		_watch.size = Vector2(44, 14)
		_watch.position = Vector2(-40, -96)
		_watch.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		_watch.add_theme_font_size_override("font_size", 10)
		_watch.add_theme_color_override("font_color", Color(0.55, 1.0, 0.7))
		_watch.add_theme_color_override("font_outline_color", Color(0.02, 0.05, 0.03))
		_watch.add_theme_constant_override("outline_size", 4)
		_watch.material = mat
		_watch.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
		_watch.visible = false
		_watch.z_index = 1
		add_child(_watch)
	elif char_id == "su_lae":
		_meter = Node2D.new()
		_meter.position = Vector2(13, -84)
		_meter.z_index = 1
		for i in 3:
			var bar := ColorRect.new()
			bar.size = Vector2(2, 2)
			bar.position = Vector2(i * 3, -2)
			bar.color = Color(0.5, 1.0, 0.55)
			bar.material = mat
			_meter.add_child(bar)
		add_child(_meter)


func _habit_ok() -> bool:
	return night and not ghost_form and visible and seen > 0.5


func _update_habits(delta: float) -> void:
	if _meter:
		_meter.visible = _habit_ok()
		_meter_t -= delta
		if _meter_t <= 0.0:
			_meter_t = 0.15
			for bar in _meter.get_children():
				var h := randi_range(1, 7) if tell_on else 1      # noise, or a flat line
				bar.size.y = h
				bar.position.y = -h
	if char_id != "htet" and char_id != "may_thu":
		return
	_habit_t -= delta
	if _habit_t > 0.0:
		return
	_habit_t = randf_range(25.0, 45.0)
	if not _habit_ok():
		return
	if char_id == "htet":
		if tell_on:
			film_wind()
	elif _watch:
		var t := Time.get_time_dict_from_system()
		_watch.text = "%02d:%02d" % [t.hour, t.minute] if tell_on else "--:--"
		_watch.visible = true
		if tell_on:
			Sound.at("ab_maythu_watch_beep_01", position, -10.0, 350.0)
		get_tree().create_timer(1.8).timeout.connect(func(): if is_instance_valid(_watch): _watch.visible = false)


## Htet winds the film on (after a shot, and now and then).
func film_wind() -> void:
	Sound.at("ab_htet_film_advance", position, -6.0, 450.0)
	_float("click-whirr")


func _float(text: String) -> void:
	var label := Label.new()
	label.text = text
	label.auto_translate_mode = Node.AUTO_TRANSLATE_MODE_DISABLED
	label.position = Vector2(-50, -150)
	label.size = Vector2(100, 16)
	label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	label.add_theme_font_size_override("font_size", 11)
	label.add_theme_color_override("font_color", Color(0.95, 0.92, 0.85))
	label.add_theme_color_override("font_outline_color", Color(0.1, 0.07, 0.05))
	label.add_theme_constant_override("outline_size", 4)
	label.light_mask = Lighting.PROP_LAYER
	label.z_index = 1
	add_child(label)
	var tw := label.create_tween()
	tw.tween_property(label, "position:y", -170.0, 1.2)
	tw.parallel().tween_property(label, "modulate:a", 0.0, 1.2)
	tw.tween_callback(label.queue_free)


## Kaung's Vault (own traveler): a short hop to `to`, over whatever is in between.
func vault_to(to: Vector2) -> void:
	if _vaulting:
		return
	_vaulting = true
	collision_mask = 0
	var tw := create_tween()
	tw.tween_property(self, "position", to, 0.4).set_trans(Tween.TRANS_SINE)
	tw.parallel().tween_property(body, "position:y", -36.0, 0.2).set_ease(Tween.EASE_OUT)
	tw.parallel().tween_property(body, "position:y", 0.0, 0.2).set_delay(0.2).set_ease(Tween.EASE_IN)
	tw.tween_callback(func():
		collision_mask = 1
		_vaulting = false
		sync_pos = position)
