@echo off
title Cito
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found on this computer.
  echo Please install it from https://nodejs.org and start this file again.
  pause
  exit /b
)
node "%~dp0Cito_Server.js"
pause
