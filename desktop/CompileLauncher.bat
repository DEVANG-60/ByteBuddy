@echo off
cd /d "%~dp0"
echo Compiling ByteBuddy Standalone Launcher...
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /target:winexe /out:..\ByteBuddy.exe ByteBuddyLauncher.cs
if %errorlevel% equ 0 (
    echo Compilation SUCCESS! Standalone ByteBuddy.exe generated.
) else (
    echo Compilation FAILED! Check compiler messages.
)
pause
