@echo off
chcp 65001 >nul
title CoupleBase Web Local Launcher
echo ============================================================
echo   CoupleBase (Open-Source) Local Preview Server
echo   Demo Passcodes: 1314 (Girl) / 1234 (Boy)
echo   Tip: Click top-right [Config] to customize everything!
echo ============================================================
echo.
start "" "http://127.0.0.1:8765/"
cd /d "%~dp0web-demo"
python -m http.server 8765 --bind 127.0.0.1
pause
