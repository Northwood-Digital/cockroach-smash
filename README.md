# Cockroach Smash

Smash cockroaches on the kitchen floor, level up, and beat the Queen Cockroach.

**Play:** https://northwood-digital.github.io/cockroach-smash/

On an iPhone or iPad, open the link in Safari, tap **Share**, then **Add to Home Screen**.
The game gets its own icon, opens full screen and works without internet.

## How it plays

- **10 levels, 60 seconds each.** Each level has a goal. Reach it in 60 seconds to pass and go up a level; miss it and you can retry the level or start the game again from level 1.
- **Every level plays differently**, in its own room with its own floor and furniture around the edges. Cockroaches hide under the furniture; tap it to scare them out:
  1. First night (kitchen): the basics.
  2. The swarm (living room): lots of cockroaches at once. Unlocks the slipper power-up.
  3. Flickering light (bathroom): the bulb keeps going out (in the dark, the torch works as in level 5).
  4. Ladybird picnic (patio): ladybirds everywhere, leave them alone. Unlocks the newspaper.
  5. Lights out (basement): you only see near the torch. On a phone, hold one finger down as the torch and drag it about, and tap with another finger to smash. With a mouse the light follows the pointer.
  6. Armored roaches (garage): shelled ones need two hits (one with the frying pan power-up, unlocked here).
  7. Marching lines (diner): fast lines march across; each one that escapes costs 5 points and breaks your multiplier.
  8. The nest (pantry): smash the eggs before they hatch.
  9. Midnight gold (dining room): golden roaches everywhere and every roach splits in two.
  10. The Queen (throne room): a 90-second boss fight. Smash her guards, then chase her: she dashes, lays eggs and teleports (watch for her shadow). Halfway, her shield and 5 more guards come back; when furious only her glowing spot hurts. Beating her completes the game.
- **Points:** 10 a cockroach. Smash in a row without missing to build a multiplier (x2 at 5, x3 at 10, x4 at 20). A miss resets it. Points double in the last 10 seconds. 1 to 3 stars per level.
- **Game score:** points from every level you pass add up. A hits counter shows smashes during each level, and the game keeps a total of hits and the most hits per level. Passing levels in a row without failing earns a bonus: +100 for the 2nd, +200 for the 3rd, and so on. Failing (or quitting mid-level) resets it.
- **Continue or start over:** the start screen continues your game where you left off, or starts a new one from level 1.
- **The Queen's diary:** every game tells a new story (6 of them, with names that change each time). Pass a level to find the next page; the Queen adds a P.S. about how you just played. Beat her at level 10 and she tells you her secret. Finished stories stay on a shelf to reread and share.
- **After the Queen:** rematches against a stronger Queen each time, peppers for better trophies, crowns for speed, finishing moves, Night Infestation, secret roaches, and:
  - **The Queen's palace** (after 1 win): 4 bonus rooms (attic, rooftop, sewer, laundry) and the Roach King, with a last story page.
  - **Looks** (from the start screen): slipper looks, splat styles and floor themes, unlocked by stars and Queen and King wins. Looks never change difficulty.
  - **Ladybird helper** (after 2 wins): a friendly ladybird that eats a roach every few seconds.
  - **Endless mode** (after 3 wins): no timer and 3 lives; each roach must be smashed before it gets away, and they get faster.
- **Power-ups:** you smash with your finger. Power-ups you earn sit in the bar at the bottom of the screen: slipper (after level 1, wider hits), bug spray (after level 3: a can of puffs, each tap sprays a cloud and roaches in it choke and drop; tap the can again to put it down and smash with your finger), frying pan (after level 5, cracks shells and stuns roaches nearby), cheese bait (after level 7, roaches crowd round the cheese) and golden hour (after level 9, double points). Tap one for 10 seconds (the spray runs on puffs instead); each works once per level and comes back at the next. A glowing green roach turns up once a level: smash it to recharge one.
- **Double smash:** squash two (or three) cockroaches with one hit (not in marching lines) for bonus points, a Double smash sticker, and a power-up boost: +10 seconds on the one running, or a used one comes back.
- **Music and sound:** fourteen tunes made in the game, with no sound files: Sunny kitchen (cheerful), Brave slipper march, Roach rock, Thunder slipper (metal), Dusty boots (slow country), Banjo breakdown (bluegrass), Slipper stomp (country dance), Pantry polka, Sunrise marimba (African style), Hall of the Roach King (Grieg's In the Hall of the Mountain King, public domain), Kitchen jig (Celtic), Cozy evening (calm instrumental), Jingle Bells and Deck the Halls (Jingle Bells is the default in December). Music plays only while a level is being played: it fades out when the level ends and comes back in at the next one (in Options, picking a tune plays it as a preview). New tunes go in the `TRACKS` list in the script. The Options screen (on the start screen) has switches and volume sliders for sound effects and music, and the tune picker (a thin music bar under the top bar is there during play too: tap the tune name to switch tunes, drag the slider for music volume, or tap the gear to pause and open Options); the speaker button at the top turns sound effects on or off, and the music note button next to it turns the music on or off.
- **Every day:** a daily challenge with a different twist (does not change your game).

Progress is saved on the device (localStorage key `roachSave`). Settings for tuning are at the top of the script in `index.html`.
Add `#debug` to the address to get `window.roachDebug` for testing cartoons, `#level10` to jump to level 10 (the Queen), or `#lvl6` to jump to any level.

Fonts: Saira and Saira Stencil One, SIL Open Font License (see `font-license.txt`).

- **Difficulty:** Easy, Medium, Hard or Impossible, picked on the start screen. It changes roach speed, level goals, power-up time, spray puffs and the Queen's strength. On Hard a miss costs 10 points. Impossible roaches dodge, misses cost 20 points and you get one power-up a level. Each difficulty keeps its own best scores, and beating the Queen on Easy, Hard or Impossible earns its own sticker. Beating her on Impossible unlocks God mode, harder still.
