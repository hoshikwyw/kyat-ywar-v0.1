class_name Props
extends RefCounted
## Village props built from art/2d/tileset/tileset_notes.md.
##
## All numbers are in PNG pixels at 1x, measured from the top-left of the
## image (as in the notes). Each prop's node origin is the BOTTOM-CENTRE of
## its PNG, so Y-sort uses the point where it touches the ground.
##
## Shape formats:
##   rect    [x, y, w, h]
##   ellipse [cx, cy, rx, ry]
##   poly    [x0, y0, x1, y1, ...]

const DIR := "res://assets/tileset/props/"

const SPECS := {
	"house": {
		"body": "house_body", "size": [448, 512], "top": "house_roof",
		"collide_rects": [[56, 470, 340, 30]],
		"occluder_polys": [[36, 318, 412, 336, 392, 500, 60, 500]],
		"fade_rect": [14, 50, 420, 300],
	},
	"well": {
		"body": "well", "size": [192, 208],
		"collide_ellipses": [[96, 150, 62, 34]],
		"occluder_ellipses": [[96, 158, 60, 42]],
	},
	"lantern_post": {
		"body": "lantern_post", "size": [80, 240],
		"collide_rects": [[32, 222, 18, 14]],
		"lamp": [44, 8],  # lamp hangs here (top-centre of lantern_lamp.png)
	},
	"banyan": {
		"body": "banyan_trunk", "size": [384, 320], "top": "banyan_canopy",
		"top_size": [512, 400], "top_centre": [193, 20],
		"collide_ellipses": [[195, 296, 80, 20]],
		"occluder_polys": [[120, 310, 160, 140, 150, 20, 236, 20, 224, 140, 270, 310]],
	},
	"tree_small_1": {
		"body": "tree_small_trunk_1", "size": [96, 176], "top": "tree_small_canopy_1",
		"top_size": [208, 192], "top_centre": [48, -30],
		"collide_ellipses": [[48, 166, 12, 6]],
		"occluder_rects": [[38, 10, 22, 160]],
	},
	"tree_small_2": {
		"body": "tree_small_trunk_2", "size": [96, 176], "top": "tree_small_canopy_2",
		"top_size": [208, 192], "top_centre": [48, -30],
		"collide_ellipses": [[48, 166, 12, 6]],
		"occluder_rects": [[38, 10, 22, 160]],
	},
	"bamboo": {
		"body": "bamboo_clump", "size": [208, 336],
		"collide_ellipses": [[104, 322, 56, 12]],
	},
	"rock_1": {"body": "rock_1", "size": [64, 64], "collide_ellipses": [[32, 46, 14, 8]]},
	"rock_2": {"body": "rock_2", "size": [64, 64], "collide_ellipses": [[32, 46, 14, 8]]},
	"rock_3": {"body": "rock_3", "size": [64, 64], "collide_ellipses": [[32, 46, 14, 8]]},
	"rock_large": {
		"body": "rock_large", "size": [128, 96],
		"collide_ellipses": [[64, 66, 50, 16]],
		"occluder_polys": [[14, 78, 40, 30, 100, 34, 116, 78]],
	},
}


## Builds prop `kind` at ground point `pos`.
## The body goes into `world` (Y-sorted); a roof/canopy goes into `tops`
## (drawn above the characters). Returns a dict with "node", "top" (or null),
## "fade_rect" (global Rect2 or null) and "lamp_pos" (global Vector2 or null).
static func build(kind: String, pos: Vector2, world: Node2D, tops: Node2D) -> Dictionary:
	var s: Dictionary = SPECS[kind]
	var w: float = s.size[0]
	var h: float = s.size[1]
	var origin := Vector2(w / 2.0, h)  # PNG pixel that sits on `pos`

	var node := StaticBody2D.new()
	node.name = kind
	node.position = pos
	world.add_child(node)

	var spr := _sprite(s.body, Vector2(-w / 2.0, -h))
	node.add_child(spr)

	for r in s.get("collide_rects", []):
		var cs := CollisionShape2D.new()
		var shape := RectangleShape2D.new()
		shape.size = Vector2(r[2], r[3])
		cs.shape = shape
		cs.position = Vector2(r[0] + r[2] / 2.0, r[1] + r[3] / 2.0) - origin
		node.add_child(cs)
	for e in s.get("collide_ellipses", []):
		var cp := CollisionPolygon2D.new()
		cp.polygon = _ellipse(e, origin)
		node.add_child(cp)

	var occluders: Array[PackedVector2Array] = []
	for r in s.get("occluder_rects", []):
		occluders.append(_poly([r[0], r[1], r[0] + r[2], r[1], r[0] + r[2], r[1] + r[3], r[0], r[1] + r[3]], origin))
	for p in s.get("occluder_polys", []):
		occluders.append(_poly(p, origin))
	for e in s.get("occluder_ellipses", []):
		occluders.append(_ellipse(e, origin))
	for poly in occluders:
		var occ := LightOccluder2D.new()
		var op := OccluderPolygon2D.new()
		op.polygon = poly
		op.cull_mode = OccluderPolygon2D.CULL_DISABLED
		occ.occluder = op
		node.add_child(occ)

	var result := {"node": node, "top": null, "fade_rect": null, "lamp_pos": null}

	if s.has("top"):
		var top: Sprite2D
		if s.has("top_centre"):
			var tw: float = s.top_size[0]
			var th: float = s.top_size[1]
			var c := Vector2(s.top_centre[0], s.top_centre[1]) - origin
			top = _sprite(s.top, c - Vector2(tw / 2.0, th / 2.0))
			result.fade_rect = Rect2(pos + c - Vector2(tw, th) * 0.4, Vector2(tw, th) * 0.8)
		else:
			top = _sprite(s.top, Vector2(-w / 2.0, -h))
		top.position = pos
		tops.add_child(top)
		result.top = top
	if s.has("fade_rect"):
		var f: Array = s.fade_rect
		result.fade_rect = Rect2(pos + Vector2(f[0], f[1]) - origin, Vector2(f[2], f[3]))

	if s.has("lamp"):
		var lamp := _sprite("lantern_lamp", Vector2(s.lamp[0] - 24, s.lamp[1]) - origin)
		lamp.z_index = 1
		node.add_child(lamp)
		result.lamp_pos = pos + Vector2(s.lamp[0], s.lamp[1] + 36) - origin
	return result


static func _sprite(file: String, offset: Vector2) -> Sprite2D:
	var spr := Sprite2D.new()
	spr.texture = load(DIR + file + ".png")
	spr.centered = false
	spr.offset = offset
	spr.light_mask = Lighting.PROP_LAYER
	return spr


static func _poly(flat: Array, origin: Vector2) -> PackedVector2Array:
	var out := PackedVector2Array()
	for i in range(0, flat.size(), 2):
		out.append(Vector2(flat[i], flat[i + 1]) - origin)
	return out


static func _ellipse(e: Array, origin: Vector2, points := 16) -> PackedVector2Array:
	var out := PackedVector2Array()
	for i in points:
		var a := TAU * i / points
		out.append(Vector2(e[0] + cos(a) * e[2], e[1] + sin(a) * e[3]) - origin)
	return out
