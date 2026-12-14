extends Node
## Autoload "Sound" (milestone 8): audio buses, music, ambience and sound effects.
##
## Files: res://assets/audio/sfx/<category>/<name>.ogg and
## res://assets/audio/music/<name>.ogg, copied from audio/ by tools/sync_art.sh
## (see audio/sfx/sfx_notes.md and audio/music/music_notes.md).
## Sounds are named without the folder; the prefix picks it (fs_ = footsteps,
## gh_ = ghost ...). A name without its _01/_02 number picks a variation at
## random, never the same one twice in a row. Names with "_loop" loop.
##
## Buses: Master -> Music, SFX (world sounds), Ambience (loops), UI.
## Volumes are saved in user://settings.cfg, section "audio".

const SFX_DIR := "res://assets/audio/sfx/"
const MUSIC_DIR := "res://assets/audio/music/"
const CATEGORY := {"fs_": "footsteps", "amb_": "ambience", "ab_": "abilities", "gh_": "ghost",
	"int_": "interact", "nui_": "night_ui", "ph_": "phase", "ui_": "ui", "vote_": "vote_ui"}
const LOOPED_MUSIC := ["main_menu", "lobby", "night_base", "night_tension", "night_chase",
	"day_discussion", "vote_overtime_loop", "lost_spectator"]
const BUSES := ["Music", "SFX", "Ambience", "UI"]
## Starting volumes (0..1, linear). Music sits a little under the world sounds.
const DEFAULT_VOLUMES := {"Master": 0.8, "Music": 0.55, "SFX": 1.0, "Ambience": 0.8, "UI": 0.8}

var volumes := DEFAULT_VOLUMES.duplicate()
## Parent for positional sounds (the village's world node). Set by village.gd.
var world: Node2D

var _streams := {}          # path -> AudioStream
var _variants := {}         # base name -> Array of paths
var _last := {}             # base name -> last path played
var _music_a: AudioStreamPlayer
var _music_b: AudioStreamPlayer
var _music_name := ""
var _night: AudioStreamSynchronized
var _night_levels := [0.0, 0.0]   # tension, chase (0..1), smoothed
var _night_target := [0.0, 0.0]
var _amb := {}              # name -> AudioStreamPlayer
var _amb_want := {}         # name -> volume_db wanted (missing = fade out)


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	for b in BUSES:
		if AudioServer.get_bus_index(b) < 0:
			AudioServer.add_bus()
			var i := AudioServer.bus_count - 1
			AudioServer.set_bus_name(i, b)
			AudioServer.set_bus_send(i, "Master")
	var cfg := ConfigFile.new()
	if cfg.load(Lang.SETTINGS) == OK:
		for b in volumes:
			volumes[b] = clampf(float(cfg.get_value("audio", b, volumes[b])), 0.0, 1.0)
	if "--mute" in OS.get_cmdline_user_args():
		volumes.Master = 0.0
	for b in volumes:
		_apply_volume(b)
	_music_a = _player("Music")
	_music_b = _player("Music")
	get_tree().node_added.connect(_on_node_added)


func _player(bus: String) -> AudioStreamPlayer:
	var p := AudioStreamPlayer.new()
	p.bus = bus
	add_child(p)
	return p


# --- volumes -------------------------------------------------------------------------

func set_volume(bus: String, value: float) -> void:
	volumes[bus] = clampf(value, 0.0, 1.0)
	_apply_volume(bus)
	var cfg := ConfigFile.new()
	cfg.load(Lang.SETTINGS)
	cfg.set_value("audio", bus, volumes[bus])
	cfg.save(Lang.SETTINGS)


func _apply_volume(bus: String) -> void:
	var i := AudioServer.get_bus_index(bus)
	if i < 0:
		return
	var v: float = volumes[bus]
	AudioServer.set_bus_volume_db(i, linear_to_db(maxf(v, 0.0001)))
	AudioServer.set_bus_mute(i, v <= 0.001)


# --- streams -------------------------------------------------------------------------

func _path(name: String) -> String:
	if ResourceLoader.exists(MUSIC_DIR + name + ".ogg"):
		return MUSIC_DIR + name + ".ogg"
	for prefix in CATEGORY:
		if name.begins_with(prefix):
			return "%s%s/%s.ogg" % [SFX_DIR, CATEGORY[prefix], name]
	return MUSIC_DIR + name + ".ogg"


## The stream for a sound name (a variation picked at random when the name
## has numbered copies).
func stream(name: String) -> AudioStream:
	var path := _path(name)
	if not ResourceLoader.exists(path):
		if not _variants.has(name):
			var list := []
			for i in range(1, 10):
				var p := _path("%s_%02d" % [name, i])
				if ResourceLoader.exists(p):
					list.append(p)
			_variants[name] = list
		var options: Array = _variants[name]
		if options.is_empty():
			push_warning("Sound not found: " + name)
			return null
		path = options.pick_random()
		if options.size() > 1 and path == _last.get(name, ""):
			path = options[(options.find(path) + 1) % options.size()]
		_last[name] = path
	if not _streams.has(path):
		var s: AudioStream = load(path)
		if s is AudioStreamOggVorbis:
			s.loop = "_loop" in name or name in LOOPED_MUSIC
		_streams[path] = s
	return _streams[path]


# --- one-shots -------------------------------------------------------------------------

## A non-positional sound (menus, the vote screen, stingers).
func ui(name: String, db := 0.0, bus := "UI", pitch := 1.0) -> AudioStreamPlayer:
	var s := stream(name)
	if s == null:
		return null
	var p := _player(bus)
	p.stream = s
	p.volume_db = db
	p.pitch_scale = pitch
	p.finished.connect(p.queue_free)
	p.play()
	return p


## A sound in the world at `pos` (heard by whoever the camera is near).
## `reach` = distance in px where it fades out.
func at(name: String, pos: Vector2, db := 0.0, reach := 900.0, pitch_var := 0.0) -> AudioStreamPlayer2D:
	if world == null or not is_instance_valid(world):
		return null
	var s := stream(name)
	if s == null:
		return null
	var p := AudioStreamPlayer2D.new()
	p.stream = s
	p.bus = "SFX"
	p.volume_db = db
	p.max_distance = reach
	p.attenuation = 1.3
	p.position = pos
	if pitch_var > 0.0:
		p.pitch_scale = randf_range(1.0 - pitch_var, 1.0 + pitch_var)
	p.finished.connect(p.queue_free)
	world.add_child(p)
	p.play()
	return p


## A looping sound that follows `node` (a lantern's flame, the ghost's presence).
## Free it (or the node) to stop it.
func attach(node: Node2D, name: String, db := 0.0, reach := 900.0, offset := Vector2.ZERO) -> AudioStreamPlayer2D:
	var s := stream(name)
	if s == null:
		return null
	var p := AudioStreamPlayer2D.new()
	p.stream = s
	p.bus = "SFX"
	p.volume_db = db
	p.max_distance = reach
	p.attenuation = 1.3
	p.position = offset
	node.add_child(p)
	p.play()
	return p


# --- music -------------------------------------------------------------------------------

## Crossfades to a track ("" = silence). "night" is the three night stems
## played together; set_night_layers() fades the upper two in and out.
func music(name: String, fade := 2.0, from := 0.0) -> void:
	if name == _music_name:
		return
	_music_name = name
	var old := _music_a
	_music_a = _music_b
	_music_b = old
	if old.playing:
		var tw := create_tween()
		tw.tween_property(old, "volume_db", -60.0, fade)
		tw.tween_callback(old.stop)
	if name.is_empty():
		return
	if name == "night":
		if _night == null:
			_night = AudioStreamSynchronized.new()
			_night.stream_count = 3
			for i in 3:
				_night.set_sync_stream(i, stream(["night_base", "night_tension", "night_chase"][i]))
		_night_levels = [0.0, 0.0]
		_night_target = [0.0, 0.0]
		_night.set_sync_stream_volume(1, -60.0)
		_night.set_sync_stream_volume(2, -60.0)
		_music_a.stream = _night
	else:
		_music_a.stream = stream(name)
	if _music_a.stream == null:
		return
	_music_a.volume_db = -40.0 if fade > 0.0 else 0.0
	_music_a.play(from)
	if fade > 0.0:
		create_tween().tween_property(_music_a, "volume_db", 0.0, fade * 0.75)


func current_music() -> String:
	return _music_name


## Night stems: tension and chase from 0 (off) to 1 (full).
func set_night_layers(tension: float, chase: float) -> void:
	_night_target = [clampf(tension, 0.0, 1.0), clampf(chase, 0.0, 1.0)]


# --- ambience ------------------------------------------------------------------------------

## The loops that should play now, name -> volume_db. Others fade out.
func ambience(want: Dictionary) -> void:
	_amb_want = want
	for name in want:
		if not _amb.has(name):
			var p := _player("Ambience")
			p.stream = stream(name)
			p.volume_db = -50.0
			p.play(randf() * 10.0)
			_amb[name] = p


func _process(delta: float) -> void:
	for name in _amb.keys():
		var p: AudioStreamPlayer = _amb[name]
		var target: float = _amb_want.get(name, -60.0)
		p.volume_db = move_toward(p.volume_db, target, delta * 20.0)   # about a 2-3 s crossfade
		if not _amb_want.has(name) and p.volume_db <= -59.0:
			p.queue_free()
			_amb.erase(name)
	if _night and _music_name == "night":
		for i in 2:
			_night_levels[i] = move_toward(_night_levels[i], _night_target[i], delta * 0.5)
			_night.set_sync_stream_volume(i + 1, linear_to_db(maxf(_night_levels[i], 0.001)))


# --- buttons ---------------------------------------------------------------------------------

## Every button clicks (and ticks softly on hover). A button can pick its
## own click with set_meta("sound", "vote_select"), or "" for none.
func _on_node_added(node: Node) -> void:
	if node is BaseButton and not node.has_meta("_sound_hooked"):
		node.set_meta("_sound_hooked", true)
		node.pressed.connect(func():
			var s: String = node.get_meta("sound", "ui_button_click")
			if not s.is_empty():
				ui(s, -2.0))
		node.mouse_entered.connect(func():
			if not node.get("disabled"):
				ui(node.get_meta("hover_sound", "ui_hover"), -10.0))
