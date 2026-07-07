@echo off
title DesignerX Build
cd /d "%~dp0"

echo Building DesignerX Chrome Extension...
echo.

call npm install
if %errorlevel% neq 0 (echo npm install failed & pause & exit /b 1)

call npm run build
if %errorlevel% neq 0 (echo Build failed & pause & exit /b 1)

echo.
echo ============================================
echo  Build complete! Load the extension:
echo  1. Open chrome://extensions
echo  2. Enable Developer Mode (top-right toggle)
echo  3. Click "Load unpacked"
echo  4. Select: %~dp0dist
echo ============================================
echo.
pause
