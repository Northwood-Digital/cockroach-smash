# Cockroach Smash

Smash cockroaches on the kitchen floor, level up, and beat the Queen Cockroach.

**Play:** https://northwood-digital.github.io/cockroach-smash/

On an iPhone or iPad, open the link in Safari, tap **Share**, then **Add to Home Screen**.
The game gets its own icon, opens full screen and works without internet.

## How it plays

- **Rounds:** 60 seconds. 10 points a cockroach. Smash in a row without missing to build a multiplier (x2 at 5, x3 at 10, x4 at 20). A miss resets it. Points double in the last 10 seconds.
- **Specials:** golden cockroaches (50), ladybirds to leave alone (-30, from level 4), holiday roaches in October and December.
- **Levels 1 to 10:** each level unlocks a room or a smashing tool. Story cartoons play at levels 3, 6 and 9. Every 4th round is a bonus roach parade.
- **The Queen (level 10):** a 90-second boss round: smash her guards, then hit her 10 times. Beating her plays the "Kitchen cleared" ending.
- **After the Queen:** she returns stronger each time with a new story ending; optional challenges (peppers) earn better trophies; crowns for speed; finishing moves; gold slipper; Night Infestation; secret roaches.
- **Every day:** a daily challenge with a different twist.

Progress is saved on the device (localStorage key `roachSave`). Settings for tuning are at the top of the script in `index.html`.
Add `#debug` to the address to get `window.roachDebug` for testing cartoons, or `#level10` to start a fresh player at level 10 (the Queen).

Fonts: Saira and Saira Stencil One, SIL Open Font License (see `font-license.txt`).
