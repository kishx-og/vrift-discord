@echo off
cd /d "%~dp0"
where npm >nul 2>&1
if errorlevel 1 (
    echo Install Node.js 22.12 or newer first.
    pause
    exit /b 1
)
if not exist .env (
    copy .env.example .env >nul
    echo Enter your bot token in the .env file, save it, then run this launcher again.
    notepad .env
    exit /b 1
)
call npm install
if errorlevel 1 (
    echo Dependency installation failed.
    pause
    exit /b 1
)
call npm start
pause
