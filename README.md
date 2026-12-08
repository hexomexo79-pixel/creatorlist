# Goldenfyre Creatorlist

Creator point list for the Goldenfyre GDPS.

## Updating the list

Most updates only touch the two files in `js/data/`:

- `ratings.js`: add a line to `RATING_LOG` for every newly rated level, and bump `LAST_UPDATED` in `creators.js`.
- `creators.js`: profiles (colors, descriptions, facts, gauntlets, map packs).

Points: rate 1, feature 2, epic 3, legendary 4, mythic 5.

## Files

- `js/util.js`: escaping, slugs, accent colors
- `js/roles.js`: rating tiers and role tags
- `js/stats.js`: totals, ranking, former top 1s
- `js/pages.js`: home, list and profile pages
- `js/tooltip.js`: the level popups
- `js/main.js`: routing
