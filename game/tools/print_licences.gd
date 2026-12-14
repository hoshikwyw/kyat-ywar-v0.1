extends SceneTree
## Prints the licence notices the game shows (Settings > Licences), for the
## licenses folder of a build. Used by tools/build_windows.sh:
##   Godot --headless --path game -s tools/print_licences.gd


func _init() -> void:
	print("=== LICENCES BEGIN ===")
	print(CreditsScreen.licence_document())
	quit()
