@echo off
set PATH=C:\Users\nem.jacquelinev\AppData\Roaming\nvm\v24.14.0;%PATH%
echo Node.js configurado correctamente
node --version
npm --version
echo.
echo Iniciando servidor de desarrollo...
npm run dev
pause
