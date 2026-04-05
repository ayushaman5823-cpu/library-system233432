@echo off
:: ===================================================
:: The Living Archive - Start All Servers
:: Double-click this file to start both servers.
:: ===================================================

:: Detecting Maven Path
set MVN=C:\Users\ayush\Downloads\apache-maven-3.9.14-bin\apache-maven-3.9.14\bin\mvn.cmd

if not exist "%MVN%" (
    echo [ERROR] Maven not found at %MVN%
    echo Please update the path in start-servers.bat
    pause
    exit /b 1
)

echo [INFO] Cleaning up any old instances (closing ports 8081 and 6081)...
taskkill /F /IM java.exe /T 2>nul
taskkill /F /IM node.exe /T 2>nul
timeout /t 2 /nobreak >nul

echo [INFO] Starting Java Backend (Embedded Tomcat on port 8081)...
start "Library Backend" /D "%~dp0backend" cmd /k ""%MVN%" exec:java"

echo [INFO] Waiting 5 seconds before starting frontend (port 6081)...
timeout /t 5 /nobreak >nul

echo [INFO] Starting React Frontend (Vite on port 6081)...
start "Library Frontend" /D "%~dp0" cmd /k "npm run dev"

echo.
echo ✅ Both servers are starting!
echo    Backend:  http://localhost:8081/library-backend/api/books
echo    Frontend: http://localhost:6081
echo.
echo Press any key to close this window, the servers will stay running.
pause
