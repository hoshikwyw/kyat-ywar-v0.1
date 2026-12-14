class_name Lighting
extends RefCounted
## Shared night-lighting helpers.
##
## Every light source is a PAIR of PointLight2D nodes:
## - a shadow light for layer 1 (ground tiles and characters), so walls and
##   trunks hide what is behind them (line of sight at night);
## - a plain light for layer 2 (prop sprites: houses, trees, the well), so a
##   prop is never darkened by the shadow of its own footprint.

const SHADOWED_LAYER := 1
const PROP_LAYER := 2

const NIGHT_AMBIENT := Color(0.13, 0.14, 0.24)
const DAY_AMBIENT := Color(1, 1, 1)

static var _radial: GradientTexture2D


## Soft round light texture (bright centre, smooth falloff).
static func radial_texture() -> GradientTexture2D:
	if _radial:
		return _radial
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.35, 0.75, 1.0])
	g.colors = PackedColorArray([
		Color(1, 1, 1, 1), Color(1, 1, 1, 0.7), Color(1, 1, 1, 0.18), Color(1, 1, 1, 0)])
	_radial = GradientTexture2D.new()
	_radial.gradient = g
	_radial.fill = GradientTexture2D.FILL_RADIAL
	_radial.fill_from = Vector2(0.5, 0.5)
	_radial.fill_to = Vector2(1.0, 0.5)
	_radial.width = 512
	_radial.height = 512
	return _radial


## Adds a light pair under `parent` and returns both nodes.
static func add_light(parent: Node, pos: Vector2, scale: float, energy: float,
		color: Color) -> Array[PointLight2D]:
	var lights: Array[PointLight2D] = []
	for shadowed in [true, false]:
		var l := PointLight2D.new()
		l.texture = radial_texture()
		l.texture_scale = scale
		l.energy = energy
		l.color = color
		l.position = pos
		if shadowed:
			l.range_item_cull_mask = SHADOWED_LAYER
			l.shadow_enabled = true
			l.shadow_filter = Light2D.SHADOW_FILTER_PCF5
			l.shadow_filter_smooth = 3.0
		else:
			l.range_item_cull_mask = PROP_LAYER
		parent.add_child(l)
		lights.append(l)
	return lights
