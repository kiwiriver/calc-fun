# Calc-Fun: The Mathematical Universe

A browser-first math adventure featuring six worlds, 18 clickable-planet missions, collectible characters inspired by Daniel's drawings, XP, coins and saved local progress.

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