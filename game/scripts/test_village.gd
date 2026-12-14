extends Node2D
## Milestone 2 test: one traveler (Htet) walking around a small corner of the
## village at night, carrying a light. Props block movement and cast shadows;
## roofs and tree canopies fade when the player is under them.
##
## Controls: WASD / arrows / left stick move, Shift (or pad A) runs,
## N toggles day/night, L toggles the hand light, F11 fullscreen.
## Command-line test options (after "--"): --autowalk, --day

const T := 64                      # tile size (px)
const MAP := Vector2i(36, 24)      # tiles
const GROUND := "res://assets/tileset/ground/"
const TERRAIN := "res://assets/tileset/terrain/terrain_grass_over_path.png"

var night := true
var player: Player
var world: Node2D
var tops: Node2D
var ambient: CanvasModulate
var fades: Array = []              # [{"sprite": Sprite2D, "rect": Rect2}]
var lamp_lights: Array[PointLight2D] = []
var fogs: Array[Sprite2D] = []
var hud: Label

var _fog_t := 0.0


func _ready() -> void:
	_setup_input()
	seed(7)  # same layout and tile variation every run
	_build_ground()

	world = Node2D.new()
	world.name = "World"
	world.y_sort_enabled = true
	add_child(world)
	tops = Node2D.new()
	tops.name = "RoofsAndCanopies"
	tops.z_index = 50
	add_child(tops)

	_build_edges()
	_place_props()
	_place_fog()

	player = Player.new()
	player.name = "Htet"
	player.char_id = "htet"
	player.position = Vector2(1152, 960)
	world.add_child(player)

	var cam := Camera2D.new()
	cam.limit_left = 0
	cam.limit_top = 0
	cam.limit_right = MAP.x * T
	cam.limit_bottom = MAP.y * T
	cam.position_smoothing_enabled = true
	cam.position_smoothing_speed = 6.0
	player.add_child(cam)

	ambient = CanvasModulate.new()
	add_child(ambient)
	_build_hud()

	night = not ("--day" in OS.get_cmdline_user_args())
	_apply_time()


# --- input -----------------------------------------------------------------

func _setup_input() -> void:
	var keys := {
		"move_left": [KEY_A, KEY_LEFT], "move_right": [KEY_D, KEY_RIGHT],
		"move_up": [KEY_W, KEY_UP], "move_down": [KEY_S, KEY_DOWN],
		"run": [KEY_SHIFT], "toggle_time": [KEY_N], "toggle_light": [KEY_L],
		"fullscreen": [KEY_F11],
	}
	for action in keys:
		if InputMap.has_action(action):
			continue
		InputMap.add_action(action, 0.25)
		for k in keys[action]:
			var ev := InputEventKey.new()
			ev.physical_keycode = k
			InputMap.action_add_event(action, ev)
	var axes := {
		"move_left": [JOY_AXIS_LEFT_X, -1.0], "move_right": [JOY_AXIS_LEFT_X, 1.0],
		"move_up": [JOY_AXIS_LEFT_Y, -1.0], "move_down": [JOY_AXIS_LEFT_Y, 1.0],
	}
	for action in axes:
		var jm := InputEventJoypadMotion.new()
		jm.axis = axes[action][0]
		jm.axis_value = axes[action][1]
		InputMap.action_add_event(action, jm)
	var run_btn := InputEventJoypadButton.new()
	run_btn.button_index = JOY_BUTTON_A
	InputMap.action_add_event("run", run_btn)


func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("toggle_time"):
		night = not night
		_apply_time()
	elif event.is_action_pressed("toggle_light"):
		player.toggle_light()
	elif event.is_action_pressed("fullscreen"):
		var full := DisplayServer.window_get_mode() == DisplayServer.WINDOW_MODE_FULLSCREEN
		DisplayServer.window_set_mode(
			DisplayServer.WINDOW_MODE_WINDOWED if full else DisplayServer.WINDOW_MODE_FULLSCREEN)


# --- day / night ---------------------------------------------------------------

func _apply_time() -> void:
	ambient.color = Lighting.NIGHT_AMBIENT if night else Lighting.DAY_AMBIENT
	player.set_night(night)
	for l in lamp_lights:
		l.enabled = night
	for f in fogs:
		f.visible = night
	hud.text = "Kyat Ywar  |  milestone 2 test  |  %s\n" % ("NIGHT" if night else "DAY") \
		+ "Move: WASD / arrows   Run: Shift   Day/night: N   Light: L   Fullscreen: F11"


func _process(delta: float) -> void:
	# Fade roofs and canopies while the player is under them.
	var p := player.global_position
	for f in fades:
		var target := 0.3 if (f.rect as Rect2).has_point(p) else 1.0
		var spr: Sprite2D = f.sprite
		spr.modulate.a = move_toward(spr.modulate.a, target, delta * 3.0)
	# Drift the fog slowly.
	_fog_t += delta
	for i in fogs.size():
		var fog := fogs[i]
		fog.position.x += sin(_fog_t * 0.2 + i) * 6.0 * delta + 4.0 * delta
		if fog.position.x > MAP.x * T + 300:
			fog.position.x = -300


# --- map ----------------------------------------------------------------------

## True where the dirt path is, on the CORNER grid (0..MAP.x, 0..MAP.y).
func _is_path(cx: int, cy: int) -> bool:
	if cy >= 11 and cy <= 13:                       # east-west road
		return true
	if cx >= 17 and cx <= 19 and cy >= 3:           # north-south road
		return true
	var d := Vector2((cx - 18) / 4.5, (cy - 12) / 3.2)
	return d.length() <= 1.0                        # little square by the well


func _build_ground() -> void:
	var ts := TileSet.new()
	ts.tile_size = Vector2i(T, T)
	var ids := {}
	for kind in ["grass", "dirt_path"]:
		ids[kind] = []
		for i in [1, 2, 3]:
			ids[kind].append(_add_source(ts, load("%sground_%s_%d.png" % [GROUND, kind, i]), 1))
	var terrain_id := _add_source(ts, load(TERRAIN), 16)

	var layer := TileMapLayer.new()
	layer.name = "Ground"
	layer.tile_set = ts
	layer.light_mask = Lighting.SHADOWED_LAYER
	add_child(layer)

	for y in MAP.y:
		for x in MAP.x:
			# Corner mask of where GRASS (the upper terrain) is: TL1 TR2 BL4 BR8.
			var mask := 0
			if not _is_path(x, y): mask |= 1
			if not _is_path(x + 1, y): mask |= 2
			if not _is_path(x, y + 1): mask |= 4
			if not _is_path(x + 1, y + 1): mask |= 8
			var cell := Vector2i(x, y)
			if mask == 15:
				layer.set_cell(cell, ids.grass.pick_random(), Vector2i.ZERO)
			elif mask == 0:
				layer.set_cell(cell, ids.dirt_path.pick_random(), Vector2i.ZERO)
			else:
				layer.set_cell(cell, terrain_id, Vector2i(mask, 0))


func _add_source(ts: TileSet, tex: Texture2D, frames: int) -> int:
	var src := TileSetAtlasSource.new()
	src.texture = tex
	src.texture_region_size = Vector2i(T, T)
	for i in frames:
		src.create_tile(Vector2i(i, 0))
	return ts.add_source(src)


func _build_edges() -> void:
	var edges := StaticBody2D.new()
	edges.name = "MapEdges"
	add_child(edges)
	var w := MAP.x * T
	var h := MAP.y * T
	for r in [Rect2(-64, -64, w + 128, 64), Rect2(-64, h, w + 128, 64),
			Rect2(-64, 0, 64, h), Rect2(w, 0, 64, h)]:
		var cs := CollisionShape2D.new()
		var shape := RectangleShape2D.new()
		shape.size = r.size
		cs.shape = shape
		cs.position = r.get_center()
		edges.add_child(cs)


func _place_props() -> void:
	var layout := [
		["house", Vector2(640, 600)], ["house", Vector2(1700, 640)], ["house", Vector2(560, 1350)],
		["well", Vector2(1152, 790)],
		["lantern_post", Vector2(980, 690)], ["lantern_post", Vector2(1640, 900)],
		["banyan", Vector2(1560, 1300)],
		["tree_small_1", Vector2(300, 420)], ["tree_small_2", Vector2(940, 330)],
		["tree_small_1", Vector2(2060, 1250)], ["tree_small_2", Vector2(2000, 330)],
		["tree_small_1", Vector2(240, 1080)],
		["bamboo", Vector2(2180, 820)], ["bamboo", Vector2(140, 700)],
		["rock_large", Vector2(860, 1080)], ["rock_1", Vector2(1300, 600)],
		["rock_2", Vector2(1420, 1010)], ["rock_3", Vector2(400, 820)],
	]
	for item in layout:
		var r := Props.build(item[0], item[1], world, tops)
		if r.top != null and r.fade_rect != null:
			fades.append({"sprite": r.top, "rect": r.fade_rect})
		if r.lamp_pos != null:
			lamp_lights.append_array(
				Lighting.add_light(self, r.lamp_pos, 1.3, 1.1, Color(1.0, 0.78, 0.45)))


func _place_fog() -> void:
	var tex_small: Texture2D = load("res://assets/tileset/effects/fog_patch.png")
	var tex_large: Texture2D = load("res://assets/tileset/effects/fog_patch_large.png")
	for i in 9:
		var fog := Sprite2D.new()
		fog.texture = tex_large if i % 3 == 0 else tex_small
		fog.position = Vector2(randf_range(0, MAP.x * T), randf_range(0, MAP.y * T))
		fog.modulate.a = randf_range(0.35, 0.6)
		fog.z_index = 40
		fog.light_mask = Lighting.PROP_LAYER
		add_child(fog)
		fogs.append(fog)


# --- HUD ------------------------------------------------------------------------

func _build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var panel := PanelContainer.new()
	panel.position = Vector2(12, 12)
	var style := StyleBoxFlat.new()
	style.bg_color = Color(0.08, 0.06, 0.05, 0.7)
	style.set_corner_radius_all(6)
	style.set_content_margin_all(10)
	panel.add_theme_stylebox_override("panel", style)
	layer.add_child(panel)
	hud = Label.new()
	hud.add_theme_color_override("font_color", Color(0.95, 0.9, 0.8))
	hud.add_theme_font_size_override("font_size", 15)
	panel.add_child(hud)
