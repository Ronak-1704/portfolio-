@echo off
setlocal
color 0b
echo ===================================================
echo     Ronak Soni - Cloud ^& DevOps Portfolio
echo ===================================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    color 0c
    echo [ERROR] Node.js is not installed!
    echo Please download and install it from https://nodejs.org/
    echo Press any key to exit...
    pause >nul
    exit /b
)

:: Only run npm install if the node_modules folder is missing
if not exist "node_modules\" (
    echo [INFO] First time setup: Installing necessary files...
    echo [INFO] This might take a minute or two. Please wait.
    call npm install
) else (
    echo [INFO] Dependencies found! Fast-booting...
)

echo.
echo [INFO] Starting the website engine...
echo [INFO] Your browser will open automatically when ready.
echo.
echo ===================================================
echo   [ ! ] KEEP THIS WINDOW OPEN TO KEEP THE SITE RUNNING
echo   [ ! ] Press CTRL+C to stop the server
echo ===================================================
echo.

:: Run the Vite server (it will automatically open the browser because of --open in package.json)
call npm run dev
