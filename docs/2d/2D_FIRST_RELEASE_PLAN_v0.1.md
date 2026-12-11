# ကျတ်ရွာ (Kyat Ywar): 2D first release plan

**Version:** 0.1
**Date:** 2026-12-11
**Status:** The owner decided on 2026-12-11 that the **first release is 2D**. Also CONFIRMED on 2026-12-11: the art look (rendered from the 3D models), the camera (top-down 3/4), the first platform (Windows on itch.io) and day discussion by text chat (§11). Other details are [PROPOSAL] unless marked CONFIRMED.

**Relationship to the 3D version:**
- The 3D version is **kept, unchanged, for a later release**. See `VERSIONS.md` at the project root.
- This file does **not** replace `Kyat_Ywar_Game_Design_Planning_v0.2.md` (the 3D plan). It only overrides the camera, visual style and art pipeline **for the 2D first release**.
- Story, characters, match rules and the paper prototype are **shared by both versions** and stay the source of truth: `docs/characters/`, `docs/GAMEPLAY_RULES.md`, `playtest/`.

---

## 1. What changes and what stays

| Area | 3D plan (kept for later) | 2D first release |
|---|---|---|
| Visual style | Stylized 3D | Stylized 2D, sprites rendered from the 3D models (§4) |
| Camera | Third-person 3D | **Top-down 3/4 view**, fixed angle, follows the player |
| World | 3D village models | Tilemap village plus painted props, Y-sorted |
| Lighting | 3D lights | Godot 2D lights: dark night, lantern and torch lights, walls that block sight |
| Characters | Rigged 3D models | Sprite sheets plus separate prop sprites |
| Ghost form | Mesh plus shader | Sprite plus shader (same effects: wobble, fade, scratches, upward drips) |
| Match rules | `GAMEPLAY_RULES.md` | **Same**, no change |
| Story and cast | `docs/characters/` | **Same**, no change |
| Networking | Godot ENet, server-authoritative | **Same**, with 2D positions |
| Engine | Godot 4, Compatibility renderer | **Same** |

---

## 2. Camera and view (view CONFIRMED 2026-12-11; sizes are proposals)

- **Top-down 3/4 view**: the camera looks down at about 45°, so faces and the front of clothes are visible. This matters because the game is about **whose face** a ghost is wearing.
- Fixed angle, no rotation. Smooth follow with a small look-ahead in the movement direction.
- Base resolution **1280×720**, scaled to 1080p and higher with `canvas_items` stretch mode.
- About 20×11 tiles visible at a 64 px tile size. A character is about 1.5–2.5 tiles tall, in proportion to their real height (§4.3).
- **Day:** wider view, bright, all players gather in the Square to talk and vote.
- **Night:** a smaller visible area, dark, light only from lanterns and tools.

---

## 3. Night, darkness and line of sight [PROPOSAL]

This is where the horror lives in 2D.

| Feature | Godot tool | Notes |
|---|---|---|
| Night darkness | `CanvasModulate` (dark blue) | Day uses white |
| Personal light | `PointLight2D` on each traveler | Small soft radius, the "you can only see near you" feeling |
| Lanterns, torch, headlamp, camera flash | `PointLight2D` with textures | Zaw's torch is a cone; Htet's Flash is a short bright burst |
| Walls and trees block sight | `LightOccluder2D` with shadows on | Players can't see round corners or through houses |
| What a player sees | A vision mask: other players are only drawn when inside your light **and** in line of sight | This keeps hiding and alibis meaningful |
| Dark zones (River Path, Forest Edge) | Lower light radius plus fog sprite | Same as the paper map |
| Fog and rain | Particle layers above the world | Cheap, strong mood |

**Fair-play note:** for the first release (friends playing together), the server sends all positions and the client hides what you can't see. A later version can have the server send only visible players, to stop cheating.

**Free bonus from the render pipeline:** rendering sprites from 3D models also gives **normal maps**, so 2D lights shade the characters as if they were 3D (`CanvasTexture` with a normal map).

---

## 4. Character art pipeline

### 4.1 Main route (CONFIRMED 2026-12-11): render the 3D models into sprites

```
V2Fun 3D model (art/v2fun_3d_prompts_v0.1.md)
  → Blender: fix scale, retopology check, UV and texture fixes
  → Auto-rig (V2Fun) or a free online animation library
  → Blender: orthographic camera at the 3/4 angle, fixed lighting
  → Render each animation from each direction (colour + normal map)
  → Pack frames into sprite sheets
  → Godot: AnimatedSprite2D / AnimationPlayer
```

Why this route:
- Every character uses the **same angle, scale and lighting**, so the cast looks like one game.
- No frame-by-frame drawing.
- The same models become the **3D version later**, so no work is wasted.

Details are in `art/2d/sprite_spec_v0.1.md`.

### 4.2 Backup route

If the generated 3D models are not good enough:
- Draw the sprites in Krita (free), using the turnaround sheet (`art/character_designs_v0.2.pdf`) as reference.
- Or use AI 2D sprite generation with the prompts in `art/2d/sprite_spec_v0.1.md` §6, then clean up by hand.

### 4.3 Same rules as the 3D designs

- Heights stay in proportion: Kaung 176, Htet 172, Zaw 168, Su Lae 160, May Thu 157, Daw Khin Mya 150, ghost ~185 cm.
- Colours from the design sheet.
- **Props are separate sprites** on their own layer: camera, torch, phone, bag, meter. This allows the **ghost tells** (§6) and swapping props without redrawing characters.

---

## 5. The village map [PROPOSAL]

The paper prototype map becomes the first 2D map, almost one-to-one:

| # | Location | 2D notes |
|---|---|---|
| 1 | Village Entrance | The van arrival; broken sign; start of the road |
| 2 | Tea Shop | Low tables, interior visible from above with the roof hidden when you enter |
| 3 | Square (start, day meetings) | Open, well lit; the vote happens here |
| 4 | Record Office | Small rooms, shelves that block sight |
| 5 | Old Building | Two floors shown as two separate rooms linked by stairs |
| 6 | Well | Central object, good for ambushes |
| 7 | River Path (dark) | Narrow, wet, fog, the flood memory |
| 8 | Forest Edge (dark) | Trees as occluders, very limited sight |

- **Roofs fade** when a player walks under or inside them.
- **Y-sort** so characters walk behind and in front of objects correctly.
- One compact map only for the first release (as the v0.2 plan recommends).

---

## 6. "Ghost takes a face" in 2D

The ghost uses the chosen traveler's sprite set during the day and while untransformed at night. The planned tells become sprite or UI details:

| Character | Tell in 2D |
|---|---|
| Htet Aung | The camera's film-advance animation doesn't play unless the player triggers it |
| May Thu Kyaw | The watch shows a blank face when she checks it (watch close-up in her idle) |
| Zaw Min Htike | His "Second wind" plays without the two taps unless triggered |
| Su Lae Yee | The signal meter's screen has no idle flicker |
| Daw Khin Mya | Her glasses stay on when she talks |
| Kaung Khant | The action camera's red light is steady instead of blinking |

**Transforming at night:** a short sound and light cue, then the ghost-form sprite. While transformed, the traveler sprite is missing from the map (the alibi mechanic, as in `GAMEPLAY_RULES.md` §4).

**Catching:** the ghost holds the catch key next to a traveler. Both sprites play their hold and struggle animations, with a struggle meter in the UI.

---

## 7. Day screen, voting and story in 2D [PROPOSAL]

- **Discussion:** players stand in the Square; in-game text chat plus quick-chat phrases (CONFIRMED, §11). Speech bubbles appear above the speaking character.
- **Vote screen:** large **painted portraits** of every living player, rendered from the 3D model bust or painted in Krita. Votes are hidden until everyone has voted.
- **Banished or caught:** the portrait fades like a water-damaged photo (matching the ghost theme), and the role is shown for a banished player.
- **Story:** still images with text, in the photograph style, between matches and in a short intro. No cutscene animation for the first release.

---

## 8. Technical notes (Godot 4, 2D) [PROPOSAL]

| Area | Plan |
|---|---|
| Renderer | Compatibility, for low-end PCs and old phones |
| Movement | `CharacterBody2D`, 8-direction movement (keyboard / controller); same speed for all characters |
| Animation | `AnimatedSprite2D` for the body, child sprites for props, `AnimationTree` for direction blending |
| Network | ENet, host-authoritative; `MultiplayerSynchronizer` for position, direction, animation state and light state |
| Hidden info | Roles kept on the host; clients only get their own role |
| Map | `TileMapLayer` with occluder and collision layers |
| Shaders | Ghost form (wobble, alpha fade, scratches), photo-fade portraits, night colour |
| Audio | Positional `AudioStreamPlayer2D`; footsteps louder in dark zones |

---

## 9. Platform and release (zero budget) (CONFIRMED 2026-12-11)

- **First release: Windows PC on itch.io** (free to publish).
- Steam needs a fee, so it's for later.
- Android after the PC version is stable. 2D makes this much easier than 3D.
- Online play: one player hosts; friends connect through a free VPN tool (Tailscale or ZeroTier), as in the earlier hosting advice. No paid servers.

---

## 10. Milestones for the 2D first release [PROPOSAL]

| # | Milestone | Exit criteria |
|---|---|---|
| 1 | Paper playtest | 3+ paper matches played; rule changes written down |
| 2 | One-character sprite test | Htet: model → render → sprite sheet → walking in Godot with a light |
| 3 | Grey-box map | All 8 locations as simple shapes, collision, occluders, night light |
| 4 | Local multiplayer | 2–6 players connect and move; host keeps the state |
| 5 | Core loop | Night → day → vote, catching, win checks, one catch per night |
| 6 | All six characters | Sprites, props, abilities, ghost-takes-a-face |
| 7 | Story and UI | Portraits, vote screen, intro images, Burmese and English text |
| 8 | Playtest build | Friends and family test, fixes |
| 9 | itch.io release | Free or pay-what-you-want first release |

Milestones 2–5 can run with placeholder squares before the final sprites exist.

---

## 11. Decisions

The owner accepted all the recommendations on 2026-12-11 ("go with all your recommendations").

| # | Question | Decision |
|---|---|---|
| 1 | Art look | ✅ **CONFIRMED:** sprites **rendered from the 3D models** (§4.1). Hand-drawn or AI 2D art is only the backup route. |
| 2 | Camera | ✅ **CONFIRMED:** **top-down 3/4 view**, fixed angle (§2). |
| 3 | First platform | ✅ **CONFIRMED:** **Windows PC on itch.io** first; Android after the PC version is stable (§9). |
| 4 | Day discussion | ✅ **CONFIRMED:** **in-game text chat plus quick-chat phrases** (for example "I was at the Well", "I saw the ghost near the River Path", "I trust ___"). Players who want voice use their own free voice app (for example Discord) alongside the game. No in-game voice in the first release. |

Why text chat for question 4 (this one wasn't explained earlier, so here it is):
- In-game voice in Godot takes real work: recording, compression, sending, echo and noise problems.
- Text chat and quick phrases are cheap to build, work on slow connections, and can be in **Burmese and English**.
- Quick phrases help players who type slowly and keep discussion about the game.
- Spectators ("the lost") get their own chat channel, which text makes easy (`GAMEPLAY_RULES.md`, spectators).
- In-game voice can come later if playtests show players want it.

Still open (not blocking):
- Free online animation sources and their license terms for a released game.
- V2Fun's terms for commercial use of generated models.
- Burmese font and text input on Windows for the chat.
