@echo off
title ByteBuddy Desktop Launcher
echo ==========================================================
echo    ByteBuddy: Intelligent Gamified Coding Ecosystem
echo ==========================================================
echo.
echo Starting local application server...
start /b python -m http.server 8000
timeout /t 2 >nul

echo.
echo Launching ByteBuddy Standalone App Mode...
start chrome --app=http://localhost:8000 || start http://localhost:8000

echo.
echo Server active in background. Close this terminal window to stop the server.
echo ==========================================================
pause
