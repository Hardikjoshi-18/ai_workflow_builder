@echo off
REM AI Workflow Builder - Start Script (Windows)
REM This script helps you start the application quickly

echo 🤖 AI Workflow Builder - Starting...
echo.

REM Check if .env file exists
if not exist .env (
    echo ❌ .env file not found!
    echo 📝 Creating .env from .env.example...
    copy .env.example .env
    echo.
    echo ⚠️  Please edit .env and add your API keys:
    echo    - OPENAI_API_KEY
    echo    - BRAVE_API_KEY
    echo.
    pause
)

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not running!
    echo Please start Docker Desktop and try again.
    pause
    exit /b 1
)

echo 🐳 Starting Docker containers...
docker-compose up -d

echo.
echo ⏳ Waiting for services to start...
timeout /t 10 /nobreak >nul

REM Check if services are running
docker-compose ps | find "Up" >nul
if errorlevel 1 (
    echo.
    echo ❌ Some services failed to start!
    echo Check logs with: docker-compose logs
    pause
    exit /b 1
)

echo.
echo ✅ Services started successfully!
echo.
echo 📱 Access the application:
echo    Frontend:  http://localhost:3000
echo    Backend:   http://localhost:8000
echo    API Docs:  http://localhost:8000/docs
echo.
echo 📊 View logs:
echo    docker-compose logs -f
echo.
echo 🛑 Stop services:
echo    docker-compose down
echo.
pause

