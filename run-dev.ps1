Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd apps/api; npm run start:dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd apps/web; npm run dev"