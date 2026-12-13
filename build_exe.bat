@echo off
cd /d "%~dp0"
".venv\Scripts\pyinstaller.exe" ^
  --noconfirm ^
  --clean ^
  --onefile ^
  --noconsole ^
  --name "SuperQuiz" ^
  --icon "web\assets\app_icon.ico" ^
  --add-data "web;web" ^
  --collect-data "certifi" ^
  --hidden-import "edge_tts" ^
  --hidden-import "aiohttp" ^
  main.py
echo.
echo Build finished! Check dist\SuperQuiz.exe
pause
