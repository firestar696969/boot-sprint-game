# Boot Sprint

A 3D racing game for ages 13 and up: a new track every day, 20 permanent tracks (also mirrored and in storms), four open maps and private rooms for friends.

![A red car drifting on a volcano road](pics/drift.jpg)

[Play it here](https://firestar696969.github.io/boot-sprint-game/) or read [how to play](https://firestar696969.github.io/boot-sprint-game/guide.html).
It is a static website: any web host can serve this folder as it is.

## Files

| File | What it is |
|---|---|
| `index.html` | The racing game and its menus |
| `privacy.html` | What the site sends and keeps, and the terms of play |
| `style.css`, `privacy.css` | How the pages look |
| `src/config.js` | **Start here:** game name and the play-with-friends address |
| `src/main.js` | The game, with comments explaining each part |
| `src/track.js`, `car.js` | Road and scenery, the cars |
| `src/daily.js`, `arches.js` | How new daily roads are put together, and the arch of each place |
| `src/rivals.js`, `racing.js` | The three computer drivers: who they are and the medal times, and how they race |
| `src/paint.js` | The patterns painted over a car, such as stripes. Add new ones at the end of the list |
| `src/places.js` | The ten places (sky, plants, landmarks), their storms, the road shapes and the list of tracks |
| `src/traffic.js` | Other cars in the open maps, and duels with the rivals you meet there |
| `src/blockcar.js` | The Gearloft, a car made of little blocks, with cogs and propellers that turn |
| `src/together.js` | Makes everybody in a room start a race at the same moment |
| `src/events.js` | Events in the open maps: time trials, drift zones, speed traps, jumps |
| `src/records.js` | Daily goals, stars, badges and everything that is counted |
| `src/keys.js`, `src/save.js` | Which key does what, and moving saved progress to another device |
| `guide.html`, `guide.css`, `pics/` | The how-to-play page and its pictures |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Playing without a connection, and adding the game to a home screen |
| `src/replay.js`, `photo.js` | Replays with their cameras, and saving a photo |
| `src/cups.js`, `podium.js` | Cups: races in a row for points, and the podium at the end |
| `src/drive.js` | How a car drives: weight, tyres, engine and gears |
| `src/garage.js` | The cars, what each one is made of and how to unlock them |
| `src/admin.js` | A very fast car for the owner to play alone with. Nothing won with it is saved |
| `src/graphics.js` | The Graphics screen: Low, Medium and High, shadows and glow |
| `src/look.js`, `shafts.js`, `water.js`, `clouds.js` | Colour grading, mist and wind, the light beams of High, water that mirrors the sky, and the painted sunset clouds |
| `src/tuner.js` | Automatic graphics: finds the best picture a device can draw smoothly |
| `src/effects.js`, `minimap.js`, `tach.js`, `audio.js` | Smoke, sparks and skid marks, the little map, the speedometer, sound |
| `src/music.js` | The music, played live by code. Each place's speed, key and chords are in `MOODS` |
| `src/coach.js`, `progress.js`, `pad.js` | Tips for new players, streaks, challenge links and the result to share, game controllers |
| `src/lesson.js` | The driving lesson for new players |
| `src/night.js` | Night: headlights, and the street lamps of the open maps |
| `src/smash.js` | Pins, crates, barrels and cones to knock over in the open maps |
| `src/builder.js`, `src/pieces.js` | Building a track: the screen, and the pieces with their rules |
| `src/marathon.js` | The marathon: track after track against the clock |
| `src/knockout.js` | Knockout: rounds where the last car goes out at every other checkpoint, with quicker rivals each round |
| `src/driftrun.js` | Drift runs: the points, chains and medals |
| `src/tag.js` | The rules of tag in the open maps |
| `src/bots.js` | The three rivals playing tag |
| `src/weather.js` | Weather that comes and goes in the open maps |
| `src/units.js` | Kilometres or miles, for every speed and distance on screen |
| `src/turns.js` | Taking turns on one screen: whose go it is and the points |
| `src/net.js`, `codes.js` | Play with friends: private rooms through Supabase Realtime (set up in `config.js`), room codes |
| `src/glide.js` | Moves friends' cars smoothly between their messages, while racing and while watching them |
| `src/marks.js` | The distance tags and colour ribbons that show where friends are |
| `src/ghostlink.js` | Squeezes a run into a link, so a friend can race your ghost |
| `src/world.js` | Free roam: four open maps, gold wheels to find, ramps and speed traps |
| `game.js`, `friends.js` | Built from `src/`. Do not edit them by hand. `friends.js` is only downloaded when someone joins a room |

`CHANGELOG.md` lists what changed in each version.

## How it works

- **Same driving on every screen.** The car moves in fixed steps of 1/120 of a second, however many pictures a second are drawn (`step()` in `src/main.js`, `src/drive.js`).
- **What is simulated:** the grip of the front and rear tyres, weight moving between them, gears, slopes, kerbs and loose ground. **What is only for show:** the body leaning on its springs, smoke, sparks, skid marks and the camera. The feel is a heavy arcade car, not a full simulation.
- **Nitro rules:** a drift fills the tank, but not while nitro burns, and a very long one fills it slower. Each drift needs its own press. Otherwise a drift would pay for its own nitro for ever (`steerAndPush()` in `src/main.js`).
- **Tracks** are worked out from their name, so the same name is the same road for everyone, and a link only has to carry the name. **Ghost links** hold the run itself, about 950 characters.
- **Rooms:** each player's game drives its own car and sends where it is. Nothing is saved on a server, so there is no world ranking, and a friend could cheat.

## Looks

The cars are built from code in `src/car.js`. The ten places are pine woods, desert, highlands, palm coast, neon city, blossom valley, volcano, the Moon (with low gravity), jungle ruins and a lake at sunset. Each has its own sky, light, plants and landmark, set in `src/places.js`. The sponsor names over the road are made up and listed in `SPONSORS` in `src/track.js`. Keep the car, track, rival and sponsor names made up.

## Add a track

Add a line to the **end** of `TOUR` in `src/places.js`: a name, a place and a road shape (`classic`, `fast`, `twisty` or `hilly`). The road is worked out from the track's number, so never reorder or remove lines, or saved times and shared links would point at a different road. For the same reason, `SKIP` in `src/track.js` must stay as it is. Daily tracks from 4 January 2027 are planned in `src/daily.js`: once a day has been raced, its road must not change, so a new way of making roads needs a later starting date.

## Change something

1. Edit a file in `src/`.
2. Run `./build.sh` (needs [Node.js](https://nodejs.org)) to rebuild the site.
3. To try it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Settings

Players pick Low, Medium or High and can switch shadows, glow, camera shake and smoke off, or show the frame rate. Low also skips the grass (Medium draws half of it), the second row of trees, part of the crowd, the glossy coat on car paint and the frosted glass behind the speed display. The game guesses a level for the device and steps it down if the race runs slowly, but never changes a level the player picked. Camera shake starts off for people whose device asks for less motion. The presets are at the top of `src/graphics.js`.

## Sharing a result

"Share result" copies a few lines of text: one medal emoji for each part of the race, the drift boosts and crashes, and a link ending in `#race=<track>,<seconds>`. Whoever opens the link races the same track with that time to beat. It says nothing about the bends, so it spoils nothing, and it holds no personal details.

"Send my ghost" copies a longer link with the driving line, the car and its colour added on the end. Links number the cars and colours by their place in `CARS` and `PAINTS`, so add new ones at the end of those lists.

## Licences

Keep `THIRD-PARTY-LICENSES.txt` with the site.
