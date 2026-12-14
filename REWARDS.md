# Rewards system (test versions)

Two versions of Cockroach Smash with badges and levels, for testing before one goes into the main game.

- **Kitchens:** https://northwood-digital.github.io/cockroach-smash/kitchens/ - levels unlock new rooms (bathroom L3, basement L5, diner L7) and the golden cockroach (L2).
- **Tools:** https://northwood-digital.github.io/cockroach-smash/tools/ - levels unlock smashing tools with a bigger hit (slipper L2, newspaper L4, frying pan L6) and the golden cockroach (L3). Badges shown as a sticker book.

Both:
- 10 XP per smash, 60 XP for a golden cockroach, 50 XP per badge.
- Level n needs 25*(n-1)*(n+4) XP in total (150, 350, 600, 900, 1250, 1650 ...).
- 8 badges: first smash, ten in a row, 30 in a round, 50 in a round, 90% accuracy with 20+, golden cockroach, 10 rounds played, 1,000 in total.
- Progress is saved in the browser (localStorage), separately for each version.

Next: pick one version (or combine rooms and tools) and merge it into the main game at the root index.html.

**Update:** the main game now combines both: levels alternate between new rooms and new tools, up to the Queen at level 10. Progress from these test versions carries over the first time the main game opens.
