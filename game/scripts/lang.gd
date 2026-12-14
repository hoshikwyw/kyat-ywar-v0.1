extends Node
## Autoload "Lang" (milestone 7): fonts, the language setting and messages.
##
## - Fonts: Noto Sans for Latin text with Noto Sans Myanmar as its fallback,
##   both SIL Open Font License (assets/fonts/OFL-*.txt). Set on the root
##   window's theme, so every Control uses them.
## - Translations: locale/ui.csv (keyed by the English text, or by an id for
##   lines that need their own English) and locale/story.csv (the story
##   subtitles, copied from art/2d/story/story_subtitles.csv).
## - Messages that travel over the network are sent untranslated, as a key
##   plus arguments, and every computer shows them in its own language:
##     "Night falls."                      a plain key
##     ["{0} broke free!", "Aye"]          a key with arguments ({0}, {1}...)
##   Arguments: a String starting with "#" is translated ("#The Well"), an
##   Array is a message itself, anything else is shown as it is (names, numbers).

signal changed

const SETTINGS := "user://settings.cfg"
const LANGUAGES := {"en": "English", "my": "မြန်မာ"}

var lang := "en"
var first_launch := true


func _ready() -> void:
	# First line of every log (bug reports): which build this is.
	print("Kyat Ywar %s (Godot %s, %s)" % [ProjectSettings.get_setting("application/config/version", "?"),
		Engine.get_version_info().string, OS.get_name()])
	var latin: FontFile = load("res://assets/fonts/NotoSans.ttf")
	var myanmar: FontFile = load("res://assets/fonts/NotoSansMyanmar.ttf")
	latin.fallbacks = [myanmar]
	var theme := Theme.new()
	theme.default_font = latin
	theme.default_font_size = 16
	get_tree().root.theme = theme

	var cfg := ConfigFile.new()
	if cfg.load(SETTINGS) == OK:
		lang = cfg.get_value("game", "language", "en")
		first_launch = not cfg.get_value("game", "intro_seen", false)
	else:
		lang = "my" if OS.get_locale_language() == "my" else "en"
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--lang="):
			lang = a.substr(7)
	if not LANGUAGES.has(lang):
		lang = "en"
	TranslationServer.set_locale(lang)


func set_language(code: String) -> void:
	if not LANGUAGES.has(code) or code == lang:
		return
	lang = code
	TranslationServer.set_locale(code)
	_save("language", code)
	changed.emit()


func mark_intro_seen() -> void:
	first_launch = false
	_save("intro_seen", true)


func _save(key: String, value: Variant) -> void:
	save_setting("game", key, value)


## Any saved setting (user://settings.cfg).
func setting(section: String, key: String, default: Variant) -> Variant:
	var cfg := ConfigFile.new()
	if cfg.load(SETTINGS) != OK:
		return default
	return cfg.get_value(section, key, default)


func save_setting(section: String, key: String, value: Variant) -> void:
	var cfg := ConfigFile.new()
	cfg.load(SETTINGS)
	cfg.set_value(section, key, value)
	cfg.save(SETTINGS)


## A message (see above) in this computer's language.
func msg(m: Variant) -> String:
	if m is String:
		return tr(m.substr(1) if m.begins_with("#") else m)
	if m is Array and not m.is_empty():
		var args := []
		for a in m.slice(1):
			if a is Array:
				args.append(msg(a))
			elif a is String and a.begins_with("#"):
				args.append(tr(a.substr(1)))
			else:
				args.append(str(a))
		return tr(str(m[0])).format(args)
	return str(m)


## The same message in English (for logs).
func english(m: Variant) -> String:
	if m is String and m.begins_with("#"):
		return m.substr(1)
	if m is Array and not m.is_empty():
		var args := []
		for a in m.slice(1):
			args.append(english(a) if a is Array else (a.substr(1) if a is String and a.begins_with("#") else str(a)))
		return str(m[0]).format(args)
	return str(m)


## A story subtitle line, with {NAME} (a player's name, as typed) and {ROLE}
## (a key such as "a traveler", translated) filled in.
func story_line(id: String, line: int, name := "", role := "") -> String:
	var key := "story.%s.l%d" % [id, line]
	var t := tr(key)
	if t == key:
		return ""
	return t.format({"NAME": name, "ROLE": tr(role) if not role.is_empty() else ""})


## A traveler's name in this language.
func face(char_id: String) -> String:
	return tr(Net.CHARACTER_NAMES.get(char_id, "?"))
