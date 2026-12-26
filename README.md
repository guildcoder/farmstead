# Farmstead · Existing Conditions

A standalone and editable 3D reconstruction of a West Texas farmstead, based on the supplied overhead screenshot and nine ground-level photos. This is a **conceptual model**, not a survey, photogrammetry scan, or verified property boundary. No new landscaping or proposed construction has been added.

## Run
Open `index.html` in a WebGL-capable browser. No install, build, API keys, paid assets, or CDN requests are required. For a local web server: `python3 -m http.server 8080` from this folder, then visit http://localhost:8080.

## GitHub Pages
1. Create a new repository (private is recommended if your hosting plan supports private Pages).
2. Upload the **contents** of this folder to its root, including `.nojekyll`.
3. In Settings → Pages, select **Deploy from a branch**, choose your default branch and / (root), then Save.
4. Open the Pages URL after deployment. Be aware GitHub Pages sites can be public even when the source repository is private; check your settings before enabling it.

## Controls
- Desktop: WASD or arrow keys, mouse drag to turn/look, Shift to move faster.
- Mobile: left thumbstick to walk, drag on the scene to turn/look.
- Aerial: drag to orbit, vertical drag or mouse wheel to adjust distance.
- Mini-map: tap to relocate to open ground. Landmark buttons jump to reference locations.
- Light: switch between warm late-afternoon and neutral daylight.
- Reset returns to the starting point.

## Reconstruction notes
- Approximate footprint: 145 x 215 m (475 x 705 ft), 31,175 m² / 7.7 acres. This is the modeled rectangle, not a land ownership statement.
- The screenshot's 50 m scale (~147 image pixels) was used visually to approximate the scene extent; north is assumed to be the top of the screenshot.
- Building footprints, tree positions, windmill and pipe frame locations use visual interpretation. Heights, individual tree species, exact orientations, grades and utilities are unverified. The model uses flat terrain and simplified crop rows beyond the core.
- The windmill and adjacent steel frame are procedural geometry. The main house includes gable, siding and window representations; the metal barn, open carport and masonry shed are separate simple models. Other houses are contextual massing only. Vehicles and small movable objects are intentionally omitted.
- Original photos and the satellite screenshot are not bundled, and no address or GPS coordinates are stored. The scene still represents a real home and farm, so consider whether public hosting is appropriate.
- No audio, tracking, external requests, or user data collection.

## Edit
- `scene.js`: model dimensions, structures, tree placements, windmill, steel frame, poles, surface zones, and named viewpoints. Coordinates are metres: x east, n north, origin at the southwest of the modeled area.
- `app.js`: procedural meshes, WebGL renderer, lighting, collision checks, camera controls, map.
- `style.css` and `index.html`: walkthrough interface.
- To position a future object, add an entry to the structures array and adjust its geometry in the `structure` function. Bareland remains intentionally open.

The project is independent of the garden-planner preview. It can be edited and hosted without that service.
