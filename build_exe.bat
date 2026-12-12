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
  --hidden-import "clr" ^
  main.py
echo.
echo Build finished! Check dist\SuperQuiz.exe
pause
