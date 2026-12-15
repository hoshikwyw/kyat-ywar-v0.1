# Kyat Ywar tileset (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). The sources are in `src/` (`tiles.js` holds the pieces and `pieces.mjs` is the exporter).

## Conventions

- Grid: **64 x 64 px** tiles at 1x. Every file also has an `@2x` copy (128 x 128 for tiles) for hi-dpi or zoomed cameras. Use either set, but don't mix them in one TileSet.
- View: top-down 3/4, the same as the character sprites (160x192 frames, characters ~138 px tall, 0.8 px/cm). A 64 px tile is about 80 cm.
- Light comes from the top-left. Outlines are dark brown `#2b211a`, matching the characters.
- Every file is a transparent PNG. Ground tiles are fully opaque and seamless on all four edges.
- Prop origin: **bottom-centre** of the PNG, except the hanging decorations and fog, which have no ground contact. In Godot, set `Sprite2D.centered = false` and `offset = (-w/2, -h)`. Turn on Y-sort and use that origin.
- Buildings and trees are split into a **body/trunk** sprite and a **roof/canopy** sprite. Each pair is the same canvas size and lines up at the same position, so put both at the same node position. Draw the roof above the characters (a higher z_index or a separate layer), and fade it with modulate.a when a player is inside or under it. The interior floor and furniture are painted on the body, under the roof.
- Multi-frame files are horizontal strips: frame i is at x = i*w.

## Files

### ground/ (64x64, 3 variations each, seamless)

| file | use | collision | occluder |
|---|---|---|---|
| ground_earth_1..3 | bare packed earth | none | none |
| ground_dirt_path_1..3 | village paths | none | none |
| ground_grass_1..3 | grass | none | none |
| ground_mud_1..3 | mud near the river or well | none (optionally slow) | none |
| ground_riverbank_wet_1..3 | wet bank | none (optionally slow, wet trace) | none |
| ground_teashop_concrete_1..3 | tea shop floor slab | none | none |
| ground_wood_planks_1..3 | house/jetty planks | none | none |
| ground_brick_floor_1..3 | old building floor, square | none | none |
| ground_river_water_anim | **4-frame loop** (256x64 strip), 4-6 fps | full tile, blocks walking | none |
| ground_river_water_1..2 | still water variants | full tile | none |

Mix the 3 variations randomly (TileSet alternative tiles or random paint). They share an edge colour, so any order works.

### terrain/ (transitions, 16-frame strips of 64x64 = 1024x64)

- `terrain_grass_over_path`: grass (upper) over dirt path (lower)
- `terrain_bank_over_water`: wet bank over river water, with a pale foam edge
- `terrain_grass_over_bank`: grass over wet bank

**Frame index = corner mask** of where the *upper* terrain is:

- TL = 1, TR = 2, BL = 4, BR = 8
- frame 0 is all lower terrain and frame 15 is all upper terrain
- example: the top edge is upper with the bottom lower = 1+2 = **3**; the upper corner only at bottom-right = **8**

This is the classic "corner / marching squares" set. In Godot 4, slice the strip into a 16-tile atlas row and either set up a Terrain Set in **Match Corners** mode (peering bits = the mask above) or place tiles from your own map generator with the mask formula.

Collision: tiles that include water (`bank_over_water`) block walking where the water is. The simplest rule is to block frames whose mask has fewer than 2 bank corners, and treat the rest as walkable. A better rule is a per-tile polygon. Tune this in the engine.

### props/ (1x; @2x copies alongside)

Collision is given as a rectangle or ellipse in **PNG pixel coordinates at 1x** (x, y, w, h from the top-left of the image). LightOccluder2D is a polygon for the shadow casters. Only the footprint is solid, so characters can walk "behind" the upper part (Y-sort).

| file | size | collision (1x px) | LightOccluder2D | notes |
|---|---|---|---|---|
| house_body | 448x512 | stilts row rect (56,470,340,30); ladder (278,330,134,170) is walkable stairs, not solid | polygon over the stilts and floor beam (36,318)-(412,336)-(392,500)-(60,500) | raised bamboo house, open door, ladder stairs on the right |
| house_roof | 448x512 | none | roof outline (14,196)(434,196)(392,50)(56,50), only if you want roof shadows | rusty corrugated roof. Fade it when inside. |
| teashop_body | 512x384 | posts: three small rects at x=26,250,478 (9x20 at y=344). Tables: 3 rects around (110,230),(250,260),(400,230) of 68x40. Back counter (290,96,170,56) | counter rect + back wall (24,40,464,112) | open-front tea shop, stools and tables, shelf of tins |
| teashop_roof | 512x384 | none | optional | awning roof |
| record_office_body | 320x352 | front wall (14,300,292,40) minus the door gap x 128-192 if the door opens | front wall rect (14,176,292,164) | plaster office, door, barred windows; file shelves inside |
| record_office_roof | 320x352 | none | optional | flat stained roof |
| old_building_body | 512x576 | front wall (28,520,456,40) with door gaps at x 80-176, 216-312, 352-448 | wall rect (28,150,456,410) | two-storey damaged colonial building, arches, plants growing on it |
| old_building_roof | 512x576 | none | optional | tiled roof with a hole |
| old_building_stairs | 128x192 | none (walkable, raise z) | none | 8 steps, one wooden replacement step |
| well | 192x208 | ellipse centre (96,150) rx 62 ry 34 | ellipse ring (36-156, 116-200) | brick well, posts, bucket on a rope |
| lantern_post | 80x240 | rect (32,222,18,14) | thin rect (34,22,10,212) | post + bracket. The lamp is separate. |
| lantern_lamp | 48x64 | none | none | hang it at post-local (44,8)-ish; the light source goes here (PointLight2D) |
| banyan_trunk | 384x320 | ellipse centre (195,296) rx 80 ry 20 | trunk polygon (120,310)(160,140)(150,20)(236,20)(224,140)(270,310) | aerial roots hang to the ground |
| banyan_canopy | 512x400 | none | none (or a big soft shadow) | draw above the characters; fade when a player is under it. Align its centre over the trunk top. |
| tree_small_trunk_1/2 | 96x176 | ellipse centre (48,166) rx 12 ry 6 | trunk rect (38,10,22,160) | |
| tree_small_canopy_1/2 | 208x192 | none | none | position the canopy centre (104,100) about 40 px above the trunk top |
| bamboo_clump | 208x336 | ellipse centre (104,322) rx 56 ry 12 | optional | |
| toddy_palm_trunk | 96x400 | ellipse centre (48,390) rx 12 ry 6 | thin rect | |
| toddy_palm_crown | 240x208 | none | none | crown centre (120,120) on the trunk top |
| fence_bamboo_straight | 64x64 | rect (0,40,64,10) | none (light passes through) | tiles horizontally |
| fence_bamboo_post | 64x64 | rect (0,40,37,10) | none | end post |
| fence_bamboo_broken | 64x64 | rect (8,50,8,12) (post only) | none | gap is walkable |
| low_wall_straight | 64x64 | rect (0,30,64,30) | same rect | waist-high brick wall |
| low_wall_end | 64x64 | rect (0,30,40,30) | same | |
| low_wall_broken | 64x64 | rect (0,30,24,30) | same | broken part is rubble, walkable |
| rock_1..4 | 64x64 | ellipse centre (32,46) rx 14 ry 8 (rock_4: rx 18) | none | |
| rock_large | 128x96 | ellipse centre (64,66) rx 50 ry 16 | polygon (14,78)(40,30)(100,34)(116,78) | |
| reeds_1..3 | 64x96 | none (walk-through, rustle sound) | none | |
| boat_small | 288x128 | hull ellipse centre (144,67) rx 130 ry 34, if it is on land | none | |
| village_sign_broken | 160x208 | two post rects (30,186,10,14), (118,186,10,14) | none | blank weathered board, no text |
| bunting_faded_1/2 | 256x96 | none | none | hangs between two posts/houses, endpoints at (0,18) and (256,18) |
| paper_lanterns_faded | 256x128 | none | none | endpoints (0,14), (256,14) |
| van | 448x256 | footprint rect (44,170,380,56); exact footprint polygon (60,222)(435,222)(395,156)(20,156) | footprint polygon (60,222)(435,222)(395,156)(20,156) | the old white minivan from the lobby/INTRO art, parked facing left, seen from the front-left so the cracked windscreen shows on the front face. Body 375 px long (~4.7 m). Unlit headlights: add PointLight2Ds at about (53,158) and (27,116) for night. This is the only prop with a slightly oblique depth (drawn up-left) instead of straight up. |
| loudspeaker_pole | 128x500 | ellipse centre (64,488) rx 10 ry 5 | thin rect (57,30,15,460) | wooden pole ~480 px (~6 m), crossbar with two horn loudspeakers, cable down to a junction box at (70,296) and on to the ground. No text. |
| interior_wall_plaster, interior_wall_plaster_window | 64x128 | rect (0,0,64,118) | same rect | Record Office back-wall tile. The window version lets moonlight in. |
| interior_wall_brick, interior_wall_brick_window | 64x128 | rect (0,0,64,118) | same rect | Old Building back-wall tile |
| file_shelf | 128x160 | rect (6,126,116,28) | rect (6,20,116,134) | tall shelf of files and boxes |
| filing_cabinet | 64x112 | rect (8,80,48,24) | rect (8,20,48,84) | metal cabinet |
| office_desk | 160x112 | rect (8,60,144,40) | none | desk with papers |
| paper_scatter | 128x64 | none | none | loose papers, drawn flat under characters |
| rubble_pile | 128x80 | ellipse centre (64,56) rx 52 ry 16 | none | broken brick |
| fallen_beam | 192x64 | polygon (12,44)(180,24)(182,42)(14,60) | none | |
| wardrobe_old | 96x176 | rect (6,146,84,24) | rect (8,20,80,150) | |
| doorway_arch | 128x192 | rect (0,0,128,186) | same rect | upstairs inner doorway, used as a wall piece |
| floor_hole | 128x96 | ellipse centre (64,50) rx 50 ry 32 | none | hole in the boards; flat but solid |
| exit_mat | 96x32 | none | none | marks a door you can leave through; flat |

### effects/

| file | size | notes |
|---|---|---|
| fog_patch | 256x160 | soft fog blob, alpha only. Drift it slowly, use additive or normal blending, modulate.a 0.4-0.8 |
| fog_patch_large | 512x288 | larger blob |

### tileset_preview.png (960x640)

A corner of the village built from these files, with Htet and May Thu standing on it for scale. It is not used in game.

## Scale check

- A character at 1x is ~138 px tall. The house doorway is ~124 px tall, a little short for 160 cm+ characters (an adult door would be ~160 px). This is acceptable for a stylised 3/4 view. If it reads too small in game, scale the buildings by 1.25 (64 px stays the tile unit).
- The well rim sits at about waist height, and the lantern post is ~210 px (~2.6 m).

## Rebuild

The interior pieces (milestone 12) were made without the sprite kit, which is no longer on this PC. `src/render_pieces.mjs` renders pieces from `tiles.js` with the video kit's Playwright and the local headless Chromium. It writes 1x and @2x PNGs into `props/`:

```
cd C:\Users\khain\Projects\kyat-ywar\art\2d\tileset\src
ONLY="^(interior_wall|file_shelf|exit_mat)" node render_pieces.mjs C:/Users/khain/Projects/kyat-ywar/art/2d/tileset tiles.js
```

Then run `bash game/tools/sync_art.sh`. The older command below needs the sprite kit back:

```
cd C:\Users\khain\Projects\kyat-ywar\art\2d\test_htet\src
node pieces.mjs C:/Users/khain/Projects/kyat-ywar/art/2d/tileset kyat-common.js chars/htet.js chars/may_thu.js tiles.js
```

The last argument is the pieces file. Set `ONLY=<regex>` (for example `ONLY="^rock_"`) to rebuild only matching pieces.

## Not done / open

- There are no normal maps, and no shadow sprites separate from the props. The soft ground shadow is baked into the bottom of each prop.
- There is no bank-to-grass inner-corner set beyond the 16 corner tiles, no cliff or height tiles, and no bridge.
- Collision numbers are hand-measured from the drawing code. Check them in the editor.
