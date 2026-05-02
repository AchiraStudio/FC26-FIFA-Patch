@echo off
echo Creating project structure...

:: Create directories
mkdir src\assets
mkdir src\components

:: Create asset placeholders
type nul > src\assets\fc26-hero-bg.jpg
type nul > src\assets\patch-logo.png

:: Create component files
type nul > src\components\Header.jsx
type nul > src\components\Hero.jsx
type nul > src\components\Features.jsx
type nul > src\components\Gallery.jsx
type nul > src\components\Download.jsx
type nul > src\components\Donate.jsx
type nul > src\components\Credits.jsx
type nul > src\components\Footer.jsx

:: Create root src files
type nul > src\App.jsx
type nul > src\App.css
type nul > src\index.css
type nul > src\main.jsx

echo Done! Structure created successfully.
pause
