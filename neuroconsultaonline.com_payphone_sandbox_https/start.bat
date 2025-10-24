@echo off
cd backend
npm install
node init_db.js
set SIGNING_P12_PASSWORD=03SamMile$
node server.js
