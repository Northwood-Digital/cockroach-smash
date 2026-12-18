# Cockroach Smash

Smash cockroaches on the kitchen floor, level up, and beat the Queen Cockroach.

**Play:** https://northwood-digital.github.io/cockroach-smash/

On an iPhone or iPad, open the link in Safari, tap **Share**, then **Add to Home Screen**.
The game gets its own icon, opens full screen and works without internet.

## How it plays

- **15 levels, 60 seconds each.** Each level has a goal. Reach it in 60 seconds to pass and go up a level; miss it and you can retry the level or start the game again from level 1. Levels 1 to 10 lead to the Queen. Beating her opens her palace: levels 11 to 15, up to the Roach King.
- **Every level plays differently**, in its own room with its own floor and furniture around the edges. Cockroaches hide under the furniture; tap it to scare them out:
  1. First night (kitchen): the basics.
  2. The swarm (living room): lots of cockroaches at once. Unlocks the slipper power-up.
  3. Flickering light (bathroom): the bulb keeps going out (in the dark, the torch works as in level 5).
  4. Ladybird picnic (patio): ladybirds everywhere, leave them alone. Unlocks the newspaper.
  5. Lights out (basement): you only see near the torch. On a phone, hold one finger down as the torch and drag it about, and tap with another finger to smash. With a mouse the light follows the pointer.
  6. Armored roaches (garage): shelled ones need two hits (one with the frying pan power-up, unlocked here).
  7. Marching lines (diner): lines of four that keep turning, back up and sprint without warning (each line gets a freshly made path); each roach that escapes costs 5 points and breaks your multiplier.
  8. The nest (pantry): smash the eggs before they hatch.
  9. Midnight gold (dining room): golden roaches everywhere and every roach splits in two.
  10. The Queen (throne room): a 90-second boss fight. Smash her guards, then chase her: she dashes, lays eggs and teleports (watch for her shadow). Halfway, her shield and 5 more guards come back; when furious only her glowing spot hurts: miss it and she vanishes to another spot, and a tap that hits nothing gives her a hit back (`FURY_*` constants). The throne room is cluttered with boxes, cans, a crate, a chest and jars that her guards hide under. Beating her opens her palace.
  11. The dusty attic: a flickering lamp.
  12. The rooftop: marching lines over the tiles.
  13. The sewer: pitch dark.
  14. Laundry day: shelled roaches and eggs.
  15. The Roach King (royal kitchen): a second boss fight, and the last page of the story. Beating him completes the game. He writes a new letter for every win (`KING_LETTERS`, in order), with a P.S. about that game's story (`KING_PS`).
- **Points:** 10 a cockroach. Smash in a row without missing to build a multiplier (x2 at 5, x3 at 10, x4 at 20). A miss resets it. Points double in the last 10 seconds.
- **Stars are the only rating:** 1 to 3 stars per level for beating the goal by more, and 1 to 3 stars on the Queen and the King for beating them faster.
- **Game score:** points from every level you pass add up. A hits counter shows smashes during each level, and the game keeps a total of hits and the most hits per level. Passing levels in a row without failing earns a bonus: +100 for the 2nd, +200 for the 3rd, and so on. Failing (or quitting mid-level) resets it.
- **Continue or start over:** the start screen continues your game where you left off, or starts a new one from level 1.
- **The Queen's diary:** every game tells a new story (6 of them, with names that change each time). Pass a level to find the next page; the Queen adds a P.S. about how you just played. Beat her at level 10 and she tells you her secret. Finished stories stay on a shelf to reread and share.
- **One new thing at a time.** The start screen begins with just Play. Each power-up arrives with the level before it, and the extras open for good the first time a level is passed (`GIFTS` in the script):
  - Level 2: the daily challenge.
  - Level 10 (the Queen): her palace, and the Gold slipper look.
  - Level 11: Night Infestation (faster roaches and new kinds).
  - Level 12: Queen rematches against a stronger Queen each time, with peppers (optional handicaps; winning with one, or with all three, earns a sticker).
  - Level 13: finishing moves, picked in Looks.
  - Level 14: no gift now. Endless mode is open to everyone and featured at the top of the start screen (Padre asked). Endless (no time limit and no lives; the roaches get faster; all five power-ups). The first 60 seconds are free play (`ENDLESS_FREE`). After that the game stops when fewer than 20% (`AIM_MIN`) of the last 20 taps (`AIM_TAPS`) hit a roach, or when no roach is hit for 10 seconds (`IDLE_SECS`, "The cockroaches got away!"). A "Your aim" bar shows the running share; it and the floor's edge flash a warning at 25% or lower (`AIM_WARN`) and in the last 5 seconds without a hit. After the free minute, 5 hits in a row (`CHEESE_ROW`) earn another cheese; the count only runs once the last cheese is gone and the roaches round it have moved off. A glowing roach turns up every 18 to 30 seconds (`GLOW_EVERY`), and each one hit adds 5 seconds (`GLOW_SECS`) to a power-up picked at random. The Stop button ends a run and keeps its score.
  - Level 15 (the King): the Disco floor.
- **One reward per end card.** The card shows the biggest thing won in that round (a power-up, then something new on the start screen, then a diary page, then a sticker); anything else goes in a short "Also" line.
- **Looks** (from the start screen, once the first one is won): slipper looks, splat styles, floor themes and finishing moves, unlocked by stars and wins. Looks never change difficulty.
- **Sticker book:** 20 stickers.
- **Power-ups:** you smash with your finger. Power-ups you earn sit in the bar at the bottom of the screen: slipper (after level 1, wider hits), bug spray (after level 3: a can of puffs, each tap sprays a cloud and roaches in it choke and drop; tap the can again to put it down and smash with your finger), frying pan (after level 5, cracks shells and stuns roaches nearby), cheese bait (after level 7, roaches crowd round the cheese) and golden hour (after level 9, double points). Tap one for 10 seconds (the spray runs on puffs instead); each works once per level and comes back at the next. A glowing green roach turns up once a level: smash it to recharge one.
- **First wins:** the first time the Queen or the King is beaten on a difficulty, that is the headline of the end card, and small crowns on the difficulty buttons of the start screen show which difficulties each has been beaten on (`d.beat`).
- **Power-up keys:** on a keyboard, 1 to 5 use the power-ups in the order of the bar (1 Slipper, 2 Spray, 3 Pan, 4 Cheese, 5 x2); the number shows on each button on devices with a mouse. Pressing 2 again puts the spray can down.
- **Power-up announcements:** when a power-up is won during play (a used one comes back from a double smash, a glowing roach's bonus, the Endless extra cheese), the game stops while its banner shows (`NEWS_SECS`, 1.7 s): the clock and the roaches wait and taps are ignored. A double smash that only adds seconds or puffs does not stop the game.
- **Accuracy:** the share of taps that landed on a cockroach (`aimed()`: a ladybird, a dodge or the bare floor is off target). One spray puff is one tap, on target if it caught at least one roach, however many it caught (Padre asked). It is also one hit: the Hits count and the multiplier streak go up once per puff that kills, while each roach still scores its points. Taps on furniture or the Queen's shadow don't count either way, and the extra roaches of a double smash or a puff add nothing, so it can't be pushed up by them. The Sharpshooter sticker, the diary P.S. and Endless's aim bar use the same count.
- **Pause:** during a level, the pause button in the bar under the scores, or Esc, P or Space on a keyboard, stops the clock, the cockroaches and the music until Resume. The pause card is the game menu: Resume, Main menu (back to the start screen; in a level this counts as not passing it, like Quit) and Options, plus Start over in Endless, which first asks which difficulty the new run should be on (Back to the game closes the menu and goes on, like Esc). While the menu or in-game Options is open the cockroaches are hidden, and when the game goes on every one of them is somewhere new (marching lines come back in on a fresh path, the Queen dives into a crack and pops up elsewhere), so the menu can't be used to line up a tap. Leaving an Endless run from the menu still keeps its score as the best if it beats it. During Endless the Best box at the top shows the Endless best (and climbs with the score once it is beaten); elsewhere it shows the levels' best. Esc again, or Resume, goes back to the game; Esc in Options during a game also goes back to it.
- **Double smash:** squash two (or three) cockroaches with one hit (not in marching lines) for bonus points, a Double smash sticker, and a power-up boost: +2 seconds on the one running, or a used one comes back. The cheese bait is the exception: it lasts 6 seconds everywhere (`CHEESE_SECS`: every level, every difficulty and Endless) and a double smash adds no time to it, only the points. The cheese runs on its own clock (`R.pu.cheeseUntil`), so another power-up can be picked up and used while it is out; a double smash while the cheese is out gives points only, for that power-up too.
- **Music and sound:** fourteen tunes made in the game, with no sound files: Sunny kitchen (cheerful), Brave slipper march, Roach rock, Thunder slipper (metal), Dusty boots (slow country), Banjo breakdown (bluegrass), Slipper stomp (country dance), Pantry polka, Sunrise marimba (African style), Hall of the Roach King (Grieg's In the Hall of the Mountain King, public domain), Kitchen jig (Celtic), Cozy evening (calm instrumental), Jingle Bells and Deck the Halls (Jingle Bells is the default in December). Music plays only while a level is being played: it fades out when the level ends and comes back in at the next one (in Options, picking a tune plays it as a preview). New tunes go in the `TRACKS` list in the script. The Options screen (on the start screen) has switches and volume sliders for sound effects and music, and the tune picker (a thin music bar under the top bar is there during play too: tap the tune name to switch tunes, drag the slider for music volume, or tap the gear to pause and open Options); the speaker button at the top turns sound effects on or off, and the music note button next to it turns the music on or off.
- **Every day:** a daily challenge with a different twist (does not change your game).

Progress is saved on the device (localStorage key `roachSave`). Settings for tuning are at the top of the script in `index.html`.
Add `#debug` to the address to get `window.roachDebug` for testing cartoons, `#level10` to jump to level 10 (the Queen), or `#lvl6` to jump to any level.

Fonts: Saira and Saira Stencil One, SIL Open Font License (see `font-license.txt`).

- **Difficulty:** Easy, Medium, Hard or Impossible, picked on the start screen, or on the end card after any game (the switch above Play again sets the difficulty for the next game). It changes roach speed, level goals, power-up time, spray puffs and the Queen's strength. Easy (made easier at Padre's ask) has roaches at 0.6x speed, goals at 45%, 20-second power-ups, 10 spray puffs, a Queen with 4 fewer hits and 6 fewer guards who teleports half as often, and a tap area 25% bigger. On Hard a miss costs 10 points. Impossible roaches dodge, misses cost 20 points and you get one power-up a level. Each difficulty keeps its own best scores, and beating the Queen on Easy, Hard or Impossible earns its own sticker. Beating her on Impossible unlocks God mode, harder still.
