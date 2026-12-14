@echo off
rem Opens the Kyat Ywar project in the Godot editor.
set "GODOT=%LOCALAPPDATA%\Microsoft\WinGet\Packages\GodotEngine.GodotEngine_Microsoft.Winget.Source_8wekyb3d8bbwe\Godot_v4.8-stable_win64.exe"
if not exist "%GODOT%" set "GODOT=godot"
start "" "%GODOT%" --editor --path "%~dp0."
