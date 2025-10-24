#!/bin/bash
cd backend
npm install
node init_db.js
export SIGNING_P12_PASSWORD="03SamMile$"
node server.js
