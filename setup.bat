@echo off
echo Setting up Environmental Monitoring App with Firebase...

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Docker is not installed. Please install Docker Desktop from https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

REM Check if Docker Compose is available
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    docker compose version >nul 2>&1
    if %errorlevel% neq 0 (
        echo Docker Compose is not available. Please ensure Docker Desktop is installed and running.
        pause
        exit /b 1
    )
)

REM Create .env file if it doesn't exist
if not exist BackEnd\.env (
    echo Creating .env file...
    echo OPENWEATHER_API_KEY=your_openweather_api_key_here > BackEnd\.env
    echo USGS_API_URL=https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson >> BackEnd\.env
    echo. >> BackEnd\.env
    echo # Firebase Configuration >> BackEnd\.env
    echo FIREBASE_PROJECT_ID=your_firebase_project_id >> BackEnd\.env
    echo FIREBASE_PRIVATE_KEY_ID=your_private_key_id >> BackEnd\.env
    echo FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY----- >> BackEnd\.env
    echo your_private_key >> BackEnd\.env
    echo -----END PRIVATE KEY----- >> BackEnd\.env
    echo " >> BackEnd\.env
    echo FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com >> BackEnd\.env
    echo FIREBASE_CLIENT_ID=your_client_id >> BackEnd\.env
    echo FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth >> BackEnd\.env
    echo FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token >> BackEnd\.env
    echo FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs >> BackEnd\.env
    echo FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xxxxx%%40your_project.iam.gserviceaccount.com >> BackEnd\.env
    echo. >> BackEnd\.env
    echo Please edit BackEnd\.env and add your OpenWeatherMap API key and Firebase service account credentials.
    echo Get OpenWeatherMap API key from: https://openweathermap.org/api
    echo Get Firebase credentials from: https://console.firebase.google.com/
)

REM Build and start the services
echo Starting backend service with Docker Compose...
if exist docker-compose.yml (
    docker-compose up --build -d
) else (
    docker compose up --build -d
)

echo.
echo Services are starting up...
echo Backend will be available at http://localhost:3000
echo Data is now synchronized with Firebase Firestore
echo.
echo To view logs: docker-compose logs -f
echo To stop: docker-compose down
echo.
echo For the mobile app, run 'setup_mobile.bat'
pause