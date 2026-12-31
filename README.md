# Boot Sprint

A daily 3D racing game for ages 13 and up.
It is a static website: any web host can serve this folder as it is.

## Files

| File | What it is |
|---|---|
| `index.html` | The racing game and its menus |
| `privacy.html` | What the site sends and keeps, and the terms of play |
| `style.css`, `privacy.css` | How the pages look |
| `src/config.js` | **Start here:** game name and the play-with-friends address |
| `src/main.js` | The game, with comments explaining each part |
| `src/track.js`, `car.js`, `rivals.js` | Road and scenery, the cars, the computer drivers |
| `src/garage.js` | The three cars, their handling and how to unlock them |
| `src/graphics.js` | The Graphics screen: Low, Medium and High, shadows and glow |
| `src/effects.js`, `minimap.js`, `tach.js`, `audio.js` | Smoke, sparks and skid marks, the little map, the speedometer, sound |
| `src/coach.js`, `progress.js`, `pad.js` | Tips for new players, streaks and challenge links, game controllers |
| `src/net.js` | Play with friends: private rooms through Supabase Realtime (set up in `config.js`) |
| `src/world.js` | Free roam: the open map, gold wheels to find, ramps and speed traps |
| `game.js` | Built from `src/`. Do not edit it by hand |

## Looks

The cars are built from code in `src/car.js`. Each place (woods, desert, highlands) has its own evening sky, light and plants, set in `BIOMES` at the top of `src/track.js`. The sponsor names over the road are made up and listed in `SPONSORS` there; keep them made up.

## Change something

1. Edit a file in `src/`.
2. Run `./build.sh` (needs [Node.js](https://nodejs.org)) to rebuild the site.
3. To try it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Graphics settings

Players pick Low, Medium or High and can switch shadows, glow, camera shake and smoke off, or show the frame rate. Low also skips the second row of trees, part of the crowd, the glossy coat on car paint and the frosted glass behind the speed display. The game guesses a level for the device and steps it down if the race runs slowly, but never changes a level the player picked. Camera shake starts off for people whose device asks for less motion. The presets are at the top of `src/graphics.js`.

## Challenge links

"Challenge a friend" copies a link ending in `#race=<track>,<seconds>`. Whoever opens it races the same track with that time to beat. It holds no personal details. The link only works once the site is hosted.

## Licences

Keep `THIRD-PARTY-LICENSES.txt` with the site.
