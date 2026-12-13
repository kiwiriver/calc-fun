# Star Odyssey: The Mathematical Universe

A browser-first math adventure featuring 43 worlds, 129 missions, four galaxies and Star Buddies inspired by Daniel's drawings. Explore new worlds, discover mathematics and meet Star Buddies. XP, coins and friendship progress are saved locally.

## Play locally
Run `python -m http.server 8000` from the repository root, then open http://localhost:8000. No packages or backend required. Click or tap planets directly, or use Tab and Enter.

## Publish
In GitHub Settings → Pages, choose Deploy from a branch, select cartoon-quest (or main after merging) and / (root). The old Streamlit application remains available with `pip install -r requirements.txt` and `streamlit run app.py`.

## Structure
- index.html: browser application and logo
- universe.css: shared design and animation
- missions.js: mission content
- universe.js: SVG graph, navigation and reward logic
- assets/: character images
- app.py: original Streamlit demo

Progress is stored in the current browser's localStorage; no login or server is used. Replaying missions does not duplicate rewards.

## Flight time bonus
Each world is one timed game (three missions). The clock starts on entering the world and stops when the final correct answer is selected. Speed XP: up to 60 seconds = 100; up to 90 = 75; up to 120 = 50; up to 180 = 25; over 180 = 0. Normal XP, coins and character unlocks are unchanged. Replays can improve the stored best speed bonus; only the difference is added to total XP. No hard deadline.

## Optional graph guides
Function curves and slope guide lines are hidden at the start of each mission. Players can activate the Guide Laser for help; the line is revealed after a correct answer. Each new mission starts with its guide hidden. Guide use does not reduce XP.

### Time Warp
Use Activate Time Warp (+60s) as often as needed during a world. Each press extends the speed bonus thresholds by 60 seconds; assisted speed XP is capped at 75. The actual flight time remains visible. Regular XP, coins and character rewards are unchanged. The extra time resets on the next world attempt and cannot be added after finishing.

## Fresh missions on every attempt
All 43 worlds generate new numbers, equations, coordinates, and shuffled planet positions when entered, replayed, refreshed or restarted via New mission set. The three mission types per world and difficulty stay consistent. Restart resets flight time and Time Warp, but preserves earned XP, coins, best speed bonuses and collectible characters. Replaying does not duplicate permanent rewards.
Run `node tests/missions.test.cjs` for randomized generation checks.

## Four galaxies / 43 games
The six original worlds plus 15 derivative, 13 integral and 9 advanced BC worlds each offer three procedural challenges (129 total per full journey). Galaxy entry worlds are accessible independently, with sequential progression within each galaxy. Calculus uses selectable answer planets, with graphs for selected limit, tangent, curvature and area questions. New guardians are temporary vector badges until original detailed artwork is supplied. Time Warp, hints, Guide Laser, restart and permanent rewards carry over. Run `node tests/calculus.test.cjs` to check generation.

## Universe map draft
The home page shows four clickable galaxies with one orbiting moon per world. Gold-ringed moons are completed, bright outlined moons are started, and muted moons are unexplored. Galaxy pages retain sequential world unlocking; all four galaxy entry points remain available. Started worlds are persisted independently of solved missions, and older saves infer exploration from existing solved missions. No score or collection data is reset.

## Versions
- `v1`: original 43-game layout, before the interactive galaxy map.
- `v2`: interactive universe landing page and persistent exploration states.
- `v3`: Star Odyssey branding and Star Buddies friendship experience.
- `cartoon-quest`: current game development/publishing branch.
Version branches are preserved snapshots; use them to recover older layouts without resetting browser progress.

## Star Buddies
Complete three missions on a world to make a Star Buddy. Unmet buddies remain grayscale, in-progress worlds show a getting-to-know-you status, and completed buddies appear in full color. Previously completed characters automatically count as Star Buddies; the localStorage key, scores, and world IDs are unchanged. The historical #collection route is retained for existing links. Detailed original illustrations can replace temporary artwork later.
