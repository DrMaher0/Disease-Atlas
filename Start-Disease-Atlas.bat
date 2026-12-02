@echo off
setlocal
cd /d "%~dp0"
set "PORT=8000"
echo.
echo   Disease Atlas - local server
echo   Address: http://localhost:8000
echo   Close this window to stop the server.
echo.
start "" http://localhost:8000/
node "tools\_lan-server.js"
pause
