@echo off
echo Starting Burrow Notes...
echo.
echo Server will start at http://localhost:5500
echo Press Ctrl+C to stop the server
echo.
timeout /t 2 /nobreak >nul
start http://localhost:5500
python -m http.server 5500