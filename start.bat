@echo off
echo ==========================================================
echo PrimeCreds Website Launcher
echo ==========================================================
echo.
echo Make sure you have run "npm install" inside both 
echo the "backend" and "frontend" directories first!
echo.
echo Starting Backend Server (Port 5000)...
start cmd /k "cd backend && npm start"
echo Starting Frontend Angular Server (Port 4200)...
start cmd /k "cd frontend && npm start"
echo.
echo Launcher initialized successfully!
echo.
echo 1. The backend API is running on http://localhost:5000
echo 2. The Angular app will be available on http://localhost:4200 (once compiled)
echo.
pause
