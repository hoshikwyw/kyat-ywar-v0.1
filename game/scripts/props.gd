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
	"teashop": {
		"body": "teashop_body", "size": [512, 384], "top": "teashop_roof",
		"collide_rects": [[26, 344, 9, 20], [250, 344, 9, 20], [478, 344, 9, 20],
			[76, 210, 68, 40], [216, 240, 68, 40], [366, 210, 68, 40],
			[290, 96, 170, 56], [24, 120, 464, 30]],
		"occluder_rects": [[24, 40, 464, 112]],
		"fade_rect": [24, 140, 464, 230],
	},
	# Record office and old building: the outsides are solid; their doors lead to
	# separate interior rooms (milestone 12, interiors.gd).
	"record_office": {
		"body": "record_office_body", "size": [320, 352], "top": "record_office_roof",
		"collide_rects": [[14, 250, 292, 92]],
		"occluder_rects": [[14, 176, 292, 164]],
	},
	"old_building": {
		"body": "old_building_body", "size": [512, 576], "top": "old_building_roof",
		"collide_rects": [[28, 470, 456, 90]],
		"occluder_rects": [[28, 150, 456, 410]],
	},
	"old_building_stairs": {"body": "old_building_stairs", "size": [128, 192]},
	# Milestone 12: interiors (rooms just outside the village map, see interiors.gd).
	# Back-wall tiles: the whole face is solid; you stand below it.
	"wall_plaster": {"body": "interior_wall_plaster", "size": [64, 128], "collide_rects": [[0, 0, 64, 118]], "occluder_rects": [[0, 0, 64, 118]]},
	"wall_plaster_window": {"body": "interior_wall_plaster_window", "size": [64, 128], "collide_rects": [[0, 0, 64, 118]], "occluder_rects": [[0, 0, 64, 118]]},
	"wall_brick": {"body": "interior_wall_brick", "size": [64, 128], "collide_rects": [[0, 0, 64, 118]], "occluder_rects": [[0, 0, 64, 118]]},
	"wall_brick_window": {"body": "interior_wall_brick_window", "size": [64, 128], "collide_rects": [[0, 0, 64, 118]], "occluder_rects": [[0, 0, 64, 118]]},
	"file_shelf": {
		"body": "file_shelf", "size": [128, 160],
		"collide_rects": [[6, 126, 116, 28]], "occluder_rects": [[6, 20, 116, 134]],
	},
	"filing_cabinet": {"body": "filing_cabinet", "size": [64, 112], "collide_rects": [[8, 80, 48, 24]], "occluder_rects": [[8, 20, 48, 84]]},
	"office_desk": {"body": "office_desk", "size": [160, 112], "collide_rects": [[8, 60, 144, 40]]},
	"paper_scatter": {"body": "paper_scatter", "size": [128, 64], "flat": true},
	"rubble_pile": {"body": "rubble_pile", "size": [128, 80], "collide_ellipses": [[64, 56, 52, 16]]},
	"fallen_beam": {"body": "fallen_beam", "size": [192, 64], "collide_polys": [[12, 44, 180, 24, 182, 42, 14, 60]]},
	"wardrobe_old": {
		"body": "wardrobe_old", "size": [96, 176],
		"collide_rects": [[6, 146, 84, 24]], "occluder_rects": [[8, 20, 80, 150]],
	},
	"doorway_arch": {"body": "doorway_arch", "size": [128, 192], "collide_rects": [[0, 0, 128, 186]], "occluder_rects": [[0, 0, 128, 186]]},
	"floor_hole": {"body": "floor_hole", "size": [128, 96], "flat": true, "collide_ellipses": [[64, 50, 50, 32]]},
	"exit_mat": {"body": "exit_mat", "size": [96, 32], "flat": true},
	"stairs_inside": {"body": "old_building_stairs", "size": [128, 192], "flat": true},
	"toddy_palm": {
		"body": "toddy_palm_trunk", "size": [96, 400], "top": "toddy_palm_crown",
		"top_size": [240, 208], "top_centre": [48, 26],
		"collide_ellipses": [[48, 390, 12, 6]],
		"occluder_rects": [[42, 20, 12, 370]],
	},
	"fence": {"body": "fence_bamboo_straight", "size": [64, 64], "collide_rects": [[0, 40, 64, 10]]},
	"fence_broken": {"body": "fence_bamboo_broken", "size": [64, 64], "collide_rects": [[8, 50, 8, 12]]},
	"low_wall": {
		"body": "low_wall_straight", "size": [64, 64],
		"collide_rects": [[0, 30, 64, 30]], "occluder_rects": [[0, 30, 64, 30]],
	},
	"rock_4": {"body": "rock_4", "size": [64, 64], "collide_ellipses": [[32, 46, 18, 8]]},
	"reeds_1": {"body": "reeds_1", "size": [64, 96]},
	"reeds_2": {"body": "reeds_2", "size": [64, 96]},
	"reeds_3": {"body": "reeds_3", "size": [64, 96]},
	"boat": {"body": "boat_small", "size": [288, 128], "collide_ellipses": [[144, 67, 130, 34]]},
	"van": {
		"body": "van", "size": [448, 256],
		"collide_polys": [[60, 222, 435, 222, 395, 156, 20, 156]],
		"occluder_polys": [[60, 222, 435, 222, 395, 156, 20, 156]],
	},
	"loudspeaker_pole": {
		"body": "loudspeaker_pole", "size": [128, 500],
		"collide_ellipses": [[64, 488, 10, 5]],
		"occluder_rects": [[57, 30, 15, 460]],
	},
	"sign": {
		"body": "village_sign_broken", "size": [160, 208],
		"collide_rects": [[30, 186, 10, 14], [118, 186, 10, 14]],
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
	if s.get("flat", false):
		node.z_index = -1          # floor decals: under the characters

	var spr := _sprite(s.body, Vector2(-w / 2.0, -h))
	node.add_child(spr)

	for r in s.get("collide_rects", []):
		var cs := CollisionShape2D.new()
		var shape := RectangleShape2D.new()
		shape.size = Vector2(r[2], r[3])
		cs.shape = shape
		cs.position = Vector2(r[0] + r[2] / 2.0, r[1] + r[3] / 2.0) - origin
		node.add_child(cs)
	for p in s.get("collide_polys", []):
		var cpp := CollisionPolygon2D.new()
		cpp.polygon = _poly(p, origin)
		node.add_child(cpp)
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
