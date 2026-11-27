@echo off
setlocal
cd /d "%~dp0"
echo.
echo KONTUR - Frontend practice
echo.
echo [1] HTML / CSS
echo [2] JavaScript
echo [3] React
echo [4] React + API
echo [0] Exit
echo.
choice /c 12340 /n /m "Select practice: "
set "selection=%errorlevel%"
if "%selection%"=="5" exit /b 0
if "%selection%"=="4" goto react4
if "%selection%"=="3" goto react3
if "%selection%"=="2" goto html2
if "%selection%"=="1" goto html1
exit /b 1

:html1
start "" "%~dp0frontend-1-practice\index.html"
exit /b 0

:html2
start "" "%~dp0frontend-2-practice\index.html"
exit /b 0

:react3
set "practiceFolder=frontend-3-practice"
goto react

:react4
set "practiceFolder=frontend-4-practice"
goto react

:react
where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo.
  echo npm was not found. Install Node.js 24 LTS with npm.
  echo Then restart this launcher.
  echo Download: https://nodejs.org/
  pause
  exit /b 1
)
cd /d "%~dp0%practiceFolder%"
if not exist "node_modules\vite\bin\vite.js" (
  echo Installing project dependencies...
  call npm.cmd ci
  if errorlevel 1 (
    echo Installation failed. Check the error above.
    pause
    exit /b 1
  )
)
echo.
echo Keep this window open while using the application.
echo Press Ctrl+C to stop the server.
call npm.cmd run dev -- --open
if errorlevel 1 (
  echo Server failed to start. Check the error above.
  pause
  exit /b 1
)
endlocal
