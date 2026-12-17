# Architecture and simulation contract

## Stack
Native ES modules and DOM for the foundation; Node built-in test runner for deterministic engine tests. No external dependencies, CDN, network API or install step at runtime. Proposed 2D Phaser rendering layer at the frontend milestone; reserve the engine interface so the laboratory and renderer can use the same simulation. Adopt a locally bundled pinned Phaser release only after licensing/approval. Camera: top-down or station close-up, subject to owner approval. Asset manifest will use semantic keys (environment.*, tool.*, ingredient.*, ui.*, audio.*), never raw filenames as public IDs.

## Boundaries
- `src/content/catalog.js`: experiment templates, initial ingredient parameters, provenance and immutable identifiers.
- `src/simulation/engine.js`: serializable state, validation, actions, state transitions, fixed simulation tick and per-station models. Pure model code; no browser dependencies.
- `src/app.js`: DOM inputs, clock scheduling, display and control mapping only. No rules computed by UI.
- `src/styles.css`, `index.html`: accessible provisional lab UI.
- `tests/`: Node test fixtures, deterministic regression, malicious/stale input rejection where supported.
- Future `src/simulation/processes/`, `src/content/recipes/`, `src/curriculum/`, `src/rendering/`, `src/assessment/`, `src/storage/`, `assets/manifest.json`.

## Time and input
1 fixed simulated second per tick. Real-time browser loop uses monotonic wall-clock delta accumulation; no multiple heat histories due to frame rate. Default 1x. Pause explicitly resets the wall-clock accumulator; inactive browser tabs pause (no surprise offline catch-up). A large delta is bounded and displayed as a pause rather than silently speeding up. Simulation runs stations concurrently. All player actions route through validated commands. No random process at this stage. Reset deliberately discards the session. The action log and schema version are the future deterministic replay/migration boundary.

## State and model
Serializable plain values. Each station owns its recipe/experiment ID, measured initial quantities, heat setting, state, elapsed time, event/assessment trace and process metrics with explicit units. Engine uses provisional heuristic equations for three experiments, not a food-science-validated solver:
- Meat: two temperature nodes exchange heat. Surface responds to the simulated pan, core lags, removed surface cools, residual heat may increase core temperature. Thickness alters coupling. Thermal exposure and estimated moisture loss are placeholders.
- Sugar: temperature follows heat, boiling-like behavior constrains the liquid while water is present, water loss changes concentration; scorching proxy accumulates with heat. Not a candy-stage classifier or safe temperature predictor.
- Dough: proof volume responds to arbitrary yeast quantity, hydration, time and temperature factor; no validated yeast kinetics, gluten, or baking.
All numbers and feedback are explicitly experimental; do not display safe-to-eat or recipe success labels.

## Commands
Set heat, change a model-specific ingredient/parameter prior to running, start/stop a station, pause/resume session. Each accepts known station IDs and finite values in model-specific bounds; unknown commands throw. One station may be stopped while another continues. Start/stop means place/remove (not destroy); residual heat is simulated outside the heat source. Snapshot serializes versioned state; import validates core fields and rejects unsupported versions; future storage and migration must include complete provenance and constraints.

## Content/data contract (production target)
Stable ingredient ID; scientific source/edition/license; constituent fractions with units and measurement method; ingredient-specific density; storage and allergy metadata; uncertainty/range; references. Recipe record includes authored steps and process IDs with ingredient quantities, equipment, geometry and observations, timing range and evidence, hazards, substitution constraints, curriculum competency IDs, author, rights, review status. Separate goal-state assessment from recipe sequence. Parts can be combined into a dish without applying hard-coded dish success.

## Real-world validity
Calibrate model parameters using independent measurements with expected uncertainty and repeatability. Hold out test data from tuning. Store material, geometry, actual appliance conditions and measurements. Review with culinary and food safety expertise. A validated recipe must have recorded reproduction, reviewer, version, safe handling guidance and limitations. Never use a simulation alone to tell users a real meal is safe.

## Save/debug/performance
Save engine state, clock, version and action log only; never renderer handles. Future local storage/import export, schema migrations, autosave opt-in. Test deterministic replay and malformed import handling. Inspect model state in dev tools/diagnostic panel; log step count and active workstations. Render each frame independent of fixed time steps; cap backlog and avoid runaway loops. Future mobile/desktop QA includes tab throttling, narrow widths, accessibility keyboard flows, resize, saved state integrity and long-running real-time service.
