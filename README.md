# cookinggame
a cooking game

**Working title.**

An original browser-based culinary apprenticeship and competitive kitchen simulator. Learn professional cooking through realistic preparation, ingredients, heat, timing, food science, and restaurant service. The project is intended to be free to players; its final public title and software license await the owner's approval.

**Version 0.0.1 — foundation scaffold** · 2026-12-17

## Current milestone

- Documented vision, mechanics, curriculum, source audit, architecture and development roadmap.
- Deterministic, renderer-independent cooking simulation with a real-time clock, parallel workstations and replayable player actions.
- Experimental meat-heating, sugar-reduction and dough-proofing models; adjustable inputs, heat and ingredient amounts.
- Browser laboratory for inspecting simulated outcomes; pause, resume and reset.
- Automated checks for time, ingredient effects, heat, independent workstations and save state.

This is an experimental engine, not yet a validated culinary course or finished game. The current models use illustrative parameters and must not be used to decide whether real food is safe, done, or properly prepared. No recipe is certified for real-world use. No third-party code or content is imported at this stage.

## Run locally

Requires a browser and a local static server. Python and Node are development tools; the browser code has no runtime dependency or external request.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ manually. Node 20+ is sufficient to run all tests:

```sh
npm test
```

## Documentation

- [Roadmap and game design](docs/ROADMAP.md)
- [Simulation and engineering architecture](docs/ARCHITECTURE.md)
- [Curriculum and challenge map](docs/CURRICULUM.md)
- [Upstream resources and licensing](docs/SOURCES.md)
- [Development and validation rules](docs/DEVELOPMENT.md)
- [Changelog](CHANGELOG.md)

The repository name is provisional. Competition format, artwork, branding and characters will be original rather than reproductions of a television show or existing game.
