@echo off
title Debate Arena - server (tutup jendela ini untuk berhenti)
cd /d "%~dp0"
echo.
echo   DEBATE ARENA: Analytical Exposition
echo   Buka di browser:  http://localhost:8785
echo   (Jangan buka alamat http://[::]:8785 - itu tidak bisa dibuka di Windows.)
echo   Tutup jendela ini untuk menghentikan game.
echo.
start "" http://localhost:8785
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8785 --bind 127.0.0.1
) else (
  py -m http.server 8785 --bind 127.0.0.1
)
pause
