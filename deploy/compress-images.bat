@echo off
echo ========================================
echo    Marsa App - Image Compression
echo ========================================
echo.
echo This will compress all images for faster loading
echo.
echo Compressing images...
echo.

REM Create compressed folder
if not exist "compressed" mkdir compressed

REM Compress images (you'll need to install ImageMagick or use online tools)
echo To compress images manually:
echo 1. Go to https://tinypng.com
echo 2. Upload each image file
echo 3. Download compressed versions
echo 4. Replace original files
echo.
echo Images to compress:
dir *.jpg *.jpeg *.png
echo.
echo After compression, your app will load much faster!
pause
