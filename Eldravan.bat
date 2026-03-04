@echo off
title Eldravan DM Paneli
echo ========================================
echo    ELDRAVAN DM PANELI BASLATILIYOR...
echo ========================================
echo.

cd /d "D:\Eldravan\Eldrevan\Panel"

:: Sunucuyu arka planda başlat
start "" /min cmd /c "npm run dev"

:: Sunucunun ayağa kalkmasını bekle
echo Sunucu baslatiliyor, lutfen bekleyin...
timeout /t 4 /nobreak >nul

:: Tarayıcıda aç
start "" "http://localhost:5173"

echo.
echo Eldravan acildi! Bu pencereyi kapatabilirsiniz.
timeout /t 3 /nobreak >nul
