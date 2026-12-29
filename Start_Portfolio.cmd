@echo off
cd /d "%~dp0"
echo Private preview: http://127.0.0.1:4173
echo Keep this window open during preview.
node server.cjs
pause