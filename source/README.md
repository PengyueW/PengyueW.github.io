# Source code

The complete source for every project shown on
[the projects page](https://wpygg4125.github.io/projects.html).

| Project | What it is | Source | Page |
|---|---|---|---|
| **Continuum** | A native macOS control center — cleaning, disk visualization, security scanning, hardware telemetry, app management. Swift/SwiftUI with a Python scanning engine. | [`continuum`](https://github.com/PengyueW/continuum) | [Page](https://wpygg4125.github.io/projects/continuum.html) |
| **World Brief** | A local-first world news reader: ~700 feeds from 197 nations clustered into events, geolocated, ranked and translated entirely on your own machine. Python/FastAPI, vanilla JS, Kotlin. | [`world-brief`](https://github.com/PengyueW/world-brief) | [Page](https://wpygg4125.github.io/projects/world-brief.html) |
| **Composer-Conditioned Music Generation** | A decoder-only transformer trained from scratch on 68 classical composers, conditioned on composer, era and music theory. PyTorch. | [`music-ml/`](music-ml) | [Page](https://wpygg4125.github.io/projects/music-ml.html) |
| **The Wheel** | Six zero-dependency historical maps (China, Middle East, Europe, India and South-East Asia, Africa, Latin America) on one timeline from the first farmers to today, in eight languages. Vanilla HTML/CSS/JS. | [`the-wheel`](https://github.com/PengyueW/the-wheel) | [Page](https://wpygg4125.github.io/projects/the-wheel.html) · [Live](https://wpygg4125.github.io/projects/the-wheel/index.html) |
| **Markdown Peek** | A Quick Look extension for macOS: press Space on a `.md` file to see it rendered, and edit it in place. Swift, Apple frameworks only, with its own Markdown renderer. | [`markdown-preview`](https://github.com/PengyueW/markdown-preview) | [Page](https://wpygg4125.github.io/projects/markdown-preview.html) |
| **Upon the Gilded Palace** | A sandbox roguelike in Tang-dynasty Chang'an with offline local-model generation, moving from 2D to 3D. Godot 4.6, C#. **README only** while in development. | [`upon-the-gilded-palace/`](upon-the-gilded-palace) | [Page](https://wpygg4125.github.io/projects/upon-the-gilded-palace.html) |
| **ETHZ Survival** | A browser roguelite set at ETH Zürich, with procedural art and sound and optional online play. Vanilla JS, Node server. **README only** while in development. | [`ethz-survival/`](ethz-survival) | [Page](https://wpygg4125.github.io/projects/ethz-survival.html) |

Continuum, World Brief, Markdown Peek and The Wheel each live in their own repository (linked above). Wind Rider, a game I'm building with five teammates, isn't in this folder: its code lives in
[the team's repository](https://github.com/Nengeldir/ItWorksOnMyMachine), and its page is
[here](https://wpygg4125.github.io/projects/wind-rider.html).

Each project carries its own README with the architecture, how to build or run it, and its
licence where one applies.

## What is and is not here

These are source trees, not build outputs. Datasets, model checkpoints, virtual environments,
build directories, generated icons and signing material are excluded; every project's README
says how to fetch or regenerate what it needs. Shipped installers live alongside their project
pages under [`../projects/`](../projects).

The Wheel is also served directly as the live version from
[`../projects/the-wheel/`](../projects/the-wheel) — same code, no build step.
[`china-map/`](china-map) is the earlier single map of China it grew from.

## How these were built

Every project here is **architected and directed by Pengyue Wang**, with **Claude** used as an
implementation assistant.

Claude generates boilerplate, scaffolds unit tests, and accelerates front-end visual work. The
engineering judgement is mine throughout: I conceptualise the architecture, peer-review the code
that comes back, debug the inconsistencies and functional flaws, and guide Claude through the
process — deciding what gets built next, how it should behave, and when it is done.

Each project's README states how that division of labour worked on that particular code base.
