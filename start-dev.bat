@echo off
echo Starting GoaMed Development Server...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo ERROR: Dependencies not installed!
    echo Please run install.bat first.
    echo.
    pause
    exit /b 1
)

echo Starting Vite development server...
echo.
echo The application will open at: http://localhost:5173
echo.
echo Press Ctrl+C to stop the server.
echo.

call npm run dev

pause
