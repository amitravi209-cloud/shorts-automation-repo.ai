@echo off
cd /d "d:\my bots algo alpha\shorts.ai\app"
del /f /q "page.tmp.tsx" 2>nul
del /f /q "page.updated.tsx" 2>nul
echo cleaned > "d:\my bots algo alpha\shorts.ai\cleanup_status.txt"
