#!/bin/sh
# Rebuild the site from src/. Needs Node.js.
cd "$(dirname "$0")" &&
# Get the libraries, then pack src/ into the single file the page loads (game.js).
npm install --no-audit --no-fund &&
npx esbuild src/main.js --bundle --minify --format=iife --legal-comments=eof --outfile=game.js
