@echo off
cd /d "%~dp0"
title ByteBuddy Multi-User Desktop Launcher
echo ==========================================================
echo    ByteBuddy: Intelligent Gamified Coding Ecosystem
echo ==========================================================
echo.
echo Starting multi-user ByteBuddy server (LAN + Live Chat)...
start /b python tools\server.py
timeout /t 2 >nul

echo.
echo Launching ByteBuddy Standalone App Mode...
start chrome --app=http://localhost:8000 || start http://localhost:8000

echo.
echo Server active in background (Real Chat & Clan Sync Ready!).
echo Close this terminal window to stop the server.
echo ==========================================================
pause
