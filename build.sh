#!/bin/sh
# Rebuild the site from src/. Needs Node.js.
cd "$(dirname "$0")" &&
# Get the libraries, then pack src/ into the file the page loads (game.js), and the networking
# into friends.js, which is only fetched when someone joins a room.
npm install --no-audit --no-fund &&
npx esbuild src/main.js --bundle --minify --format=iife --legal-comments=eof --outfile=game.js &&
npx esbuild src/net.js --bundle --minify --format=iife --global-name=BootFriends --legal-comments=eof --outfile=friends.js
