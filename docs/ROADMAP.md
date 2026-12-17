# Project roadmap and game design

Status: initial design and source scaffold; owner approval is required for branding and later milestone scope. This document is a living roadmap, not a claim that everything is implemented.

## Vision

A free, original browser game that combines culinary school, an experimental kitchen, a professional restaurant and competitive cooking. Success depends upon learned skills rather than scripted action sequences or a hidden score alone. A player should ultimately be able to take a reviewed lesson and recipe from the game and reproduce it in a real kitchen.

### Non-negotiable principles
- Default to real elapsed cooking time: a genuine 30-minute process takes 30 simulated real-time minutes under the intended conditions. Workflow, preparation and parallel orders make waiting part of play.
- No one-click guaranteed results. Quantity, timing, heat, geometry, mixing, order, quality, storage, preparation and ingredient interactions affect outcomes.
- Allow errors and recovery: undercooking, burning, dryness, split emulsions, insufficient proofing, excessive salt, missing ingredients, crystallization, wet pastry, cross-contact, and mise en place mistakes.
- Real-world transfer is a documented quality target; only independently reviewed and tested lessons may be marked suitable for use in a real kitchen, with appropriate food safety guidance.
- Keep it original: competitive brigade format and familiar culinary dishes are inspirations; no copied show names, branding, footage, celebrity likenesses, lines, restaurant layout, or proprietary recipes.
- Do not monetize ordinary training content or gameplay; preserve offline-friendly self-contained runtime.

## Game loop
1. Enter school, practice kitchen, challenge or dinner service.
2. Read the brief, inspect ingredients and equipment, plan work and gather mise en place.
3. Weigh/cut/measure, combine ingredients, choose cookware and control temperatures. Use thermometers, timers, scales and sensory feedback.
4. Manage simultaneous dishes and changing equipment temperatures while tasks cook in real time; observe visual, sound and texture clues instead of relying exclusively on scores.
5. Plate and present before deadlines; assess individual components, seasoning, doneness, presentation, workflow and sanitation.
6. Explain successes/failures, identify recoverable techniques, record learning objectives and optionally repeat.
7. Unlock harder assignments on mastery; school supports retry without elimination. Competition uses consequences and original contestants.

## Modes
- **Culinary academy:** graded practicals, food-science experiments, knowledge checks and competency progression.
- **Free kitchen:** open ingredient inventory, no enforced recipe, experimentation, configurable resources and free-form cooking.
- **Practice recipe:** guided, then independent assessment; printable, reviewed real-world recipes only.
- **Signature dish / mystery box / blind tasting:** ingredient knowledge and improvisation.
- **Budget / dietary brief:** cost, substitutions, restrictions and nutritional context (not medical or dietary advice).
- **Timed challenges:** replicate a plate, bake to specification, complete a service without wasting ingredients.
- **Brigade dinner service:** assigned stations, tickets, coordinated pass, remakes, multiple orders, communication.
- **Competition campaign:** original roster of NPC contestants; team selection, station allocation, judging, elimination and finale; fairness and transparent rubrics.
- **Restaurant management (late):** purchasing, inventory rotation, staffing, menu pricing, workload and equipment availability.

## Player controls and experience
Use keyboard/mouse and touch-compatible DOM controls. Actions are verbs: select, inspect, pick up, weigh, portion, cut, whisk, fold, knead, stir, season, place, turn, probe, remove, rest, plate, wash, sanitize, pause, resume. A future 2D Phaser kitchen renders equipment, movement and hands; the simulation is independent of scene/UI. No final graphic style selected yet. Use original or cleared artwork and audio; no generated asset unless requested.

Time is 1x in default practice/service. Explicit pause in offline practice freezes all simulation stations. No offline catch-up for unattended cooking, no automatic time compression; optional separately labelled training skip/acceleration is a future owner decision and excluded from scored realism sessions unless specifically authorized.

## Food simulation requirements
- Material model: mass, water/fat/protein/carb/sugar/starch, dissolved solids, acidity, salt, allergen tags, structure, phase, temperature field and exposed surface.
- Geometry: portion size, thickness, shape, cut area, contact with equipment.
- Equipment: burner/oven setpoint versus measured surface/air temperature, heat capacity, fan, evaporation, pan contact, lid, rack position.
- Processes: heat conduction, convection, radiation, evaporation, denaturation, moisture migration, Maillard and caramelization, crystallization, emulsion formation/breakage, gelatinization, gluten development, fermentation, aeration and leavening, resting.
- Flavor: balance across salt, sweetness, sourness, bitterness, umami, aromatic intensity, fat and temperature; ingredient compatibility is probabilistic and contextual, never a universal rule.
- Safety: contamination events, hand/wash/sanitize action history, storage and temperature exposure; validated source rules independent of subjective taste, not inferred from color.
- Assessment: report causally attributable mistakes; component-level texture/flavor/appearance and timing, and separate safety status.
- Data provenance: every scientific model and recipe record includes source, revision, assumptions, ranges, review status and validation evidence. Experimental values cannot appear as certified culinary instructions.

## Dish families and content target
Classic competition dishes: Beef Wellington (sear, duxelles moisture, assembly, oven/rest), scallops (surface moisture, timing, sear), risotto (stock, agitation, texture), steak (heat, rest), fish and poultry (doneness and hygiene), lamb, braised meats, sauces (hollandaise, reductions, stocks), fresh pasta, breads, cakes, soufflé, custards, caramel, peanut brittle, chocolate, plated desserts. These are future assignments, not finished recipes.

## Milestones and gates

| Version target | Scope | Acceptance evidence |
|---|---|---|
| 0.0.1 | Documents, source scaffold, browser lab, clock/actions, provisional models | All engine tests pass; no dependencies; model limitations visible |
| 0.0.2 | Stable ingredient/equipment schema, units, action log, data import validators | Round-trip states and deterministic replay; invalid actions rejected; documented source fields |
| 0.0.3 | Thermal model and instruments | Independent calibrated meat/oven benchmarks and error bounds; no food-safety claims |
| 0.0.4 | Water and sugar: syrup, crystallization, scorching and caramel | Laboratory references + ingredient/heat/timing variations; diagnostics; test reproducibility |
| 0.0.5 | Baking and fermentation | Ingredient substitution, proof, mixing and leavening test grid; reviewed scientific observations |
| 0.0.6 | Protein, starch and sauces | Emulsion and gelatinization failure/recovery checks; task assessment |
| 0.0.7 | Ingredient database and content pipeline | Source/version/license metadata; reviewed import subsets; precise units, scaling and allergens |
| 0.0.8 | Cooking school alpha | Structured curriculum, prerequisites, guided tasks and independent practicals; mastery matrix |
| 0.0.9 | 2D kitchen frontend | Responsive keyboard/mouse/touch interaction; HUD, real-time parallel equipment, accessible cues |
| 0.0.10 | Core classic dish suite | Reviewed and reproducible reference recipes with robust failure cases including Wellington |
| 0.0.11 | Food safety and hygiene | Professionally checked, jurisdiction-aware educational rules and test fixtures |
| 0.0.12 | Free kitchen + recipe notebook | Arbitrary compositions and actions without a hard-coded recipe by default; save/load migration |
| 0.0.13 | Challenge prototypes | Signature dish, blind tasting and mystery basket with fair rubric, replayable outcomes |
| 0.0.14 | Dinner service | Simultaneous tickets, pass and station logistics; deadline and quality checks |
| 0.0.15 | Competition campaign | Original NPC teams, elimination and finale; balanced AI and save recovery |
| 0.0.16 | Restaurant simulation | Inventory, staff, purchasing, waste, operating economics |
| 0.1.0 | Public educational alpha | Validated recipes and model limits, independent culinary review, accessibility, compatibility, license audit |
| 1.0.0 | Mature public release | Stable curriculum, validated reproducible learning, full gameplay, performance and acceptance review |

Version numbers and sequence are proposed, subject to owner review; each meaningful milestone requires approval before starting the next. There is no schedule promise. The food-science modules and validated content are the critical path; graphics and competition should not hide weak models.

## Risks and controls
Scientific validity: compare with independent lab measurements and publish error ranges. Food safety: reviewed source-backed rules and no readiness assurances from toy models. Rights: no unlicensed datasets, code or visuals. Time realism: parallel station management and explicit pause policy. Sustainable content: common data schemas, no bespoke code for every dish. Scope: one independently accepted milestone at a time. Browser limitations: bounded tick budgets, local-only default storage and version migrations.
