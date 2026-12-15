class_name Interiors
extends RefCounted
## Milestone 12: the insides of the Record Office and the Old Building.
##
## The rooms are real places in the same world, built just east of the village
## map (x from 60 tiles), with black void around them. Doors are portals:
## walk into a doorway (moving through it) and you come out at the matching
## door on the other side. Light, shadows, line of sight, catching, searching
## and the bots all work as they do outside; the rooms belong to their
## location (zone 4 or 5), so location names, traces and objectives fit.
##
## Old Building: the ground floor has three doors to the street and stairs up;
## the upper floor has the stairs down and a door to the outside staircase.

const T := 64.0
const DIR := "res://assets/tileset/ground/"

## Rooms, in tiles: the floor rectangle (walls go around it).
const AREAS := {
	"record_office": {"rect": Rect2(62, 4, 12, 8), "zone": 4, "wall": "wall_plaster", "floor": "ground_teashop_concrete", "steps": "brick"},
	"old_ground": {"rect": Rect2(62, 22, 13, 9), "zone": 5, "wall": "wall_brick", "floor": "ground_brick_floor", "steps": "brick"},
	"old_upper": {"rect": Rect2(62, 41, 13, 9), "zone": 5, "wall": "wall_brick", "floor": "ground_wood_planks", "steps": "wood"},
}
## The whole interiors block (tiles), painted black underneath.
const BLOCK := Rect2(58, 0, 24, 54)

## Objective spots inside (tiles), used by objectives.gd.
const RECORD_SPOT := Vector2(71, 7.4)      # at the clerk's desk
const DOORWAY_SPOT := Vector2(68.5, 42.6)  # in front of the arch upstairs

## Portals: {rect (px), to (px), dir (the way you must be moving), from, area (where you arrive), sound}.
var portals: Array = []


static func area_at(pos: Vector2) -> String:
	var t := pos / T
	if not BLOCK.has_point(t):
		return ""
	for k in AREAS:
		if (AREAS[k].rect as Rect2).grow(1.0).has_point(t):
			return k
	return ""


static func zone_of(area: String) -> int:
	return AREAS[area].zone if AREAS.has(area) else 0


## The room's rectangle in pixels (floor plus walls), for the camera.
static func area_rect_px(area: String) -> Rect2:
	var r: Rect2 = AREAS[area].rect
	return Rect2(r.position * T, r.size * T).grow_individual(24, 150, 24, 30)


## Builds every room into the village. `put` is village._put (kind, tile_pos).
func build(village: Node, floor_parent: Node2D, world: Node2D) -> void:
	var void_bg := ColorRect.new()
	void_bg.color = Color.BLACK
	void_bg.position = BLOCK.position * T
	void_bg.size = BLOCK.size * T
	void_bg.z_index = -20
	floor_parent.add_child(void_bg)
	var rng := RandomNumberGenerator.new()
	rng.seed = 12
	for k in AREAS:
		_room(k, village, floor_parent, world, rng)
	# The outside staircase (by the Old Building's east wall): a rail on the open side
	# and a landing at the top, so you only reach its door by climbing it.
	var sx := 41.6 * T
	_wall(world, Rect2(sx + 50, 43.2 * T - 24, 8, 3.0 * T + 14), false)
	_wall(world, Rect2(sx - 58, 43.2 * T - 26, 116, 22), false)
	_furnish(village)
	_make_portals()


func _room(key: String, village: Node, floor_parent: Node2D, world: Node2D, rng: RandomNumberGenerator) -> void:
	var a: Dictionary = AREAS[key]
	var r: Rect2 = a.rect
	# floor
	for ty in int(r.size.y):
		for tx in int(r.size.x):
			var s := Sprite2D.new()
			s.texture = load("%s%s_%d.png" % [DIR, a.floor, rng.randi_range(1, 3)])
			s.centered = false
			s.position = (r.position + Vector2(tx, ty)) * T
			s.z_index = -10
			floor_parent.add_child(s)
	# the back wall: one tile per column (windows now and then)
	for tx in int(r.size.x):
		var win := tx % 4 == 2
		village._put(a.wall + ("_window" if win else ""), Vector2(r.position.x + tx + 0.5, r.position.y))
		if win:     # a little moonlight through the window
			Lighting.add_light(village, (r.position + Vector2(tx + 0.5, 1.2)) * T, 1.2, 0.35, Color(0.55, 0.65, 0.95))
	# side and front walls: dark wall tops, solid, casting shadows
	var px := Rect2(r.position * T, r.size * T)
	var top := px.position.y - 118.0
	_wall(world, Rect2(px.position.x - 22, top, 22, px.size.y + 118 + 22), false)
	_wall(world, Rect2(px.end.x, top, 22, px.size.y + 118 + 22), false)
	_wall(world, Rect2(px.position.x - 22, px.end.y, px.size.x + 44, 22), true)


## A plain wall strip. The front wall draws over feet near it (Y-sort at its
## bottom); side walls draw under the characters.
func _wall(world: Node2D, rect: Rect2, front: bool) -> void:
	var body := StaticBody2D.new()
	body.position = Vector2(rect.position.x, rect.end.y if front else rect.position.y)
	world.add_child(body)
	var local := Rect2(rect.position - body.position, rect.size)
	var cs := CollisionShape2D.new()
	var shape := RectangleShape2D.new()
	shape.size = rect.size
	cs.shape = shape
	cs.position = local.get_center()
	body.add_child(cs)
	var occ := LightOccluder2D.new()
	var op := OccluderPolygon2D.new()
	op.polygon = PackedVector2Array([local.position, Vector2(local.end.x, local.position.y), local.end, Vector2(local.position.x, local.end.y)])
	occ.occluder = op
	body.add_child(occ)
	var vis := Rect2(local.position - Vector2(0, 10 if front else 0), local.size + Vector2(0, 10 if front else 0))
	var face := Polygon2D.new()
	face.polygon = PackedVector2Array([vis.position, Vector2(vis.end.x, vis.position.y), vis.end, Vector2(vis.position.x, vis.end.y)])
	face.color = Color(0.24, 0.17, 0.12)
	face.light_mask = Lighting.PROP_LAYER
	body.add_child(face)
	var edge := Line2D.new()
	edge.points = PackedVector2Array([vis.position + Vector2(0, 1.5), Vector2(vis.end.x, vis.position.y + 1.5)]) if front \
		else PackedVector2Array([vis.position + Vector2(vis.size.x / 2.0, 0), Vector2(vis.position.x + vis.size.x / 2.0, vis.end.y)])
	edge.width = 3.0
	edge.default_color = Color(0.37, 0.27, 0.19)
	edge.light_mask = Lighting.PROP_LAYER
	body.add_child(edge)
	if not front:
		body.z_index = -1


## Furniture, in tiles (bottom-centre of each piece).
func _furnish(village: Node) -> void:
	var put := func(kind: String, area: String, local: Vector2) -> void:
		village._put(kind, (AREAS[area].rect as Rect2).position + local)
	# Record Office: an archive of shelves in aisles, the clerk's desk, cabinets.
	for x in [1.0, 3.0]:
		put.call("file_shelf", "record_office", Vector2(x, 1.9))
	put.call("filing_cabinet", "record_office", Vector2(5.0, 1.6))
	put.call("filing_cabinet", "record_office", Vector2(11.4, 1.6))
	put.call("office_desk", "record_office", Vector2(9.0, 2.5))
	for x in [1.0, 3.0]:
		put.call("file_shelf", "record_office", Vector2(x, 4.6))
	for x in [7.0, 9.0]:
		put.call("file_shelf", "record_office", Vector2(x, 5.6))
	put.call("file_shelf", "record_office", Vector2(2.0, 7.2))
	put.call("paper_scatter", "record_office", Vector2(5.5, 4.4))
	put.call("paper_scatter", "record_office", Vector2(10.5, 7.0))
	put.call("exit_mat", "record_office", Vector2(6.0, 7.95))
	# Old Building, ground floor: rubble, a fallen beam, broken low walls, the stairs up.
	put.call("stairs_inside", "old_ground", Vector2(11.5, 2.7))
	put.call("rubble_pile", "old_ground", Vector2(2.2, 2.2))
	put.call("fallen_beam", "old_ground", Vector2(6.0, 4.2))
	put.call("low_wall", "old_ground", Vector2(2.5, 5.6))
	put.call("low_wall", "old_ground", Vector2(3.5, 5.6))
	put.call("low_wall", "old_ground", Vector2(9.5, 5.6))
	put.call("rubble_pile", "old_ground", Vector2(10.6, 6.4))
	put.call("wardrobe_old", "old_ground", Vector2(7.6, 1.9))
	for x in [3.9, 6.66, 9.4]:
		put.call("exit_mat", "old_ground", Vector2(x, 8.95))
	# Old Building, upper floor: the doorway, a hole in the floor, the stairs down.
	put.call("doorway_arch", "old_upper", Vector2(6.5, 0.02))
	put.call("stairs_inside", "old_upper", Vector2(1.5, 2.7))
	put.call("floor_hole", "old_upper", Vector2(4.5, 6.2))
	put.call("wardrobe_old", "old_upper", Vector2(10.6, 3.6))
	put.call("rubble_pile", "old_upper", Vector2(9.0, 7.6))
	put.call("fallen_beam", "old_upper", Vector2(2.6, 8.4))
	put.call("paper_scatter", "old_upper", Vector2(7.6, 2.0))
	put.call("exit_mat", "old_upper", Vector2(12.4, 6.55))


func _make_portals() -> void:
	var ro: Rect2 = AREAS.record_office.rect
	var og: Rect2 = AREAS.old_ground.rect
	var ou: Rect2 = AREAS.old_upper.rect
	# Record Office front door (outside: centre of the building at (45, 30) tiles).
	_pair(Rect2(45 * T - 32, 30 * T - 12, 64, 30), Vector2.UP, Vector2(45 * T, 30 * T + 50), "",
		Rect2((ro.position.x + 6) * T - 40, ro.end.y * T - 28, 80, 28), Vector2.DOWN, Vector2((ro.position.x + 6) * T, ro.end.y * T - 64), "record_office")
	# Old Building: three street doors (building centre at (37, 46) tiles).
	for d in [[-128.0, 3.9], [8.0, 6.66], [144.0, 9.4]]:
		var ox: float = 37 * T + d[0]
		var ix: float = (og.position.x + d[1]) * T
		_pair(Rect2(ox - 40, 46 * T - 18, 80, 30), Vector2.UP, Vector2(ox, 46 * T + 46), "",
			Rect2(ix - 40, og.end.y * T - 28, 80, 28), Vector2.DOWN, Vector2(ix, og.end.y * T - 64), "old_ground")
	# Inside stairs: ground floor (top right) <-> upper floor (top left).
	_pair(Rect2((og.position.x + 11.5) * T - 40, og.position.y * T, 80, 34), Vector2.UP, Vector2((og.position.x + 11.5) * T, (og.position.y + 3.3) * T), "old_ground",
		Rect2((ou.position.x + 1.5) * T - 40, ou.position.y * T, 80, 34), Vector2.UP, Vector2((ou.position.x + 1.5) * T, (ou.position.y + 3.3) * T), "old_upper", "fs_wood")
	# Outside staircase (by the east wall, top at about (41.6, 43.4) tiles) <-> upper floor east door.
	_pair(Rect2(41.6 * T - 44, 43.3 * T, 88, 36), Vector2.UP, Vector2(41.6 * T + 110, 46.2 * T + 30), "",
		Rect2(ou.end.x * T - 30, (ou.position.y + 6) * T - 44, 30, 88), Vector2.RIGHT, Vector2(ou.end.x * T - 70, (ou.position.y + 6) * T), "old_upper", "fs_wood", 230.0)


## Two doors that lead to each other: going through A brings you out at B's
## arrival point, and the other way round.
func _pair(a: Rect2, a_dir: Vector2, a_arrive: Vector2, a_area: String,
		b: Rect2, b_dir: Vector2, b_arrive: Vector2, b_area: String, sound := "int_door_creak_open", a_approach := 90.0) -> void:
	portals.append({"rect": a, "dir": a_dir, "to": b_arrive, "from": a_area, "area": b_area, "sound": sound, "approach": a_approach})
	portals.append({"rect": b, "dir": b_dir, "to": a_arrive, "from": b_area, "area": a_area, "sound": sound if sound != "int_door_creak_open" else "int_door_close"})


## The portal a traveler at `pos`, moving with `vel`, walks through (or {}).
func portal_at(pos: Vector2, vel: Vector2) -> Dictionary:
	for p in portals:
		if (p.rect as Rect2).has_point(pos) and vel.dot(p.dir) > 1.0:
			return p
	return {}


## Bots: where to steer to get from `from` towards `to` (a door, or `to` itself).
func route(from: Vector2, to: Vector2) -> Vector2:
	var a := area_at(from)
	var b := area_at(to)
	if a == b:
		return to
	# Breadth-first over the areas ("" = outside) to find the next one.
	var prev := {a: null}
	var queue := [a]
	while not queue.is_empty():
		var cur: String = queue.pop_front()
		if cur == b:
			break
		for p in portals:
			if p.from == cur and not prev.has(p.area):
				prev[p.area] = cur
				queue.append(p.area)
	if not prev.has(b):
		return to
	var next := b
	while prev[next] != a:
		next = prev[next]
	var best := Vector2.INF
	var best_d := INF
	for p in portals:
		if p.from == a and p.area == next:
			var centre: Vector2 = (p.rect as Rect2).get_center()
			var dir: Vector2 = p.dir
			# Walk up to the door from its front: if beside or past it, go to a point
			# in front of it first, then through it.
			var c: Vector2 = centre + dir * 40.0
			var side := (from - centre) - dir * (from - centre).dot(dir)
			var back: float = p.get("approach", 90.0)
			if (from - centre).dot(dir) > -12.0 or side.length() > 30.0 and (from - centre).dot(dir) > -back - 10.0:
				c = centre - dir * back
			var d := from.distance_to(c)
			if d < best_d:
				best_d = d
				best = c
	return best if best_d < INF else to
