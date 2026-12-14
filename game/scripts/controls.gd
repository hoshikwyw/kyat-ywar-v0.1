class_name Controls
extends RefCounted
## Input actions, created in code so every scene shares them.


static func setup() -> void:
	var keys := {
		"move_left": [KEY_A, KEY_LEFT], "move_right": [KEY_D, KEY_RIGHT],
		"move_up": [KEY_W, KEY_UP], "move_down": [KEY_S, KEY_DOWN],
		"run": [KEY_SHIFT], "toggle_time": [KEY_N], "toggle_light": [KEY_L],
		"fullscreen": [KEY_F11], "toggle_map": [KEY_M],
		"interact": [KEY_E], "struggle": [KEY_SPACE], "transform": [KEY_T],
		"start_match": [KEY_F5], "spectate_next": [KEY_TAB],
		"ability": [KEY_Q], "habit": [KEY_G], "screenshot": [KEY_F12],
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


static func toggle_fullscreen() -> void:
	var full := DisplayServer.window_get_mode() == DisplayServer.WINDOW_MODE_FULLSCREEN
	DisplayServer.window_set_mode(
		DisplayServer.WINDOW_MODE_WINDOWED if full else DisplayServer.WINDOW_MODE_FULLSCREEN)
