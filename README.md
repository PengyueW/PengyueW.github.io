# wpygg4125.github.io

The personal site of **Pengyue Wang / 王鹏越** — software engineer.
Live at **[wpygg4125.github.io](https://wpygg4125.github.io/)**.

It is a static site with no build step: plain HTML, CSS and JavaScript with a vendored copy of
Bootstrap. Clone it and open `index.html`, or serve the directory with anything at all.

## What's in here

| Path | What |
|---|---|
| `index.html` | Landing page — about, selected work, contact |
| `projects.html` | Every project, each linking to its own page and to its source |
| `projects/` | One page per project, plus the shipped installers and the live version of The Wheel |
| [`source/`](source) | Source for projects hosted in this repository |
| `tools/` | Small self-contained browser tools and games |
| `resources/` | Images, icons, fonts and textures used by the pages |

## The projects

Each project page links to its source or README. Some projects have their own repositories.

| Project | Source | Page |
|---|---|---|
| **Continuum** — native macOS control center (Swift/SwiftUI + a Python scanning engine) | [`continuum`](https://github.com/PengyueW/continuum) | [Page](https://wpygg4125.github.io/projects/continuum.html) |
| **World Brief** — local-first world news reader, ~700 feeds from 197 nations (Python/FastAPI, vanilla JS, Kotlin) | [`world-brief`](https://github.com/PengyueW/world-brief) | [Page](https://wpygg4125.github.io/projects/world-brief.html) |
| **Composer-Conditioned Music Generation** — a decoder-only transformer trained from scratch on 68 composers (PyTorch) | [`source/music-ml`](source/music-ml) | [Page](https://wpygg4125.github.io/projects/music-ml.html) |
| **The Wheel** — six zero-dependency historical maps on one timeline, from the first farmers to today, in eight languages | [`the-wheel`](https://github.com/PengyueW/the-wheel) | [Page](https://wpygg4125.github.io/projects/the-wheel.html) · [Live](https://wpygg4125.github.io/projects/the-wheel/index.html) |
| **Sheng Tang · 盛唐** — Chinese poetry and prose with offline reading and practice (vanilla JS) | [`shengtang`](https://github.com/PengyueW/shengtang) | [Page](https://pengyuew.github.io/projects/shengtang.html) |

## How these were built

Every project here is **architected and directed by me**, with **Claude** used as an
implementation assistant. I think that is worth stating plainly rather than leaving to be
guessed at, so each project page and each source README says the same thing.

**What Claude did.** Boilerplate generation, unit-test scaffolding, accelerated front-end
visual work, and the routine implementation that follows once a design is settled.

**What I did.**

- **Conceptualised the architecture** — the module boundaries, the data models, and the
  constraints each project is built around: Continuum's feature-kit split and its privileged-task
  and safety boundaries, World Brief's local-first pipeline with no external AI service anywhere
  in it, the music model's tokenisation and conditioning scheme, The Wheel's zero-dependency
  keyframe-and-interpolate design.
- **Peer-reviewed the code** that came back, reworking or rejecting what did not fit the design.
- **Debugged the inconsistencies and functional flaws** — the permission edge cases, the
  clustering that chained across unrelated stories, the conditioning the model was quietly
  ignoring, the seams between neighbouring polities.
- **Guided Claude throughout**, deciding what got built next, how it should behave, and when it
  was done.

The division of labour on each particular code base is described in that project's own README:
[Continuum](https://github.com/PengyueW/continuum) · [World Brief](https://github.com/PengyueW/world-brief) ·
[Music ML](source/music-ml/README.md) · [The Wheel](https://github.com/PengyueW/the-wheel).

## Contact

[wpyggg@gmail.com](mailto:wpyggg@gmail.com) ·
[GitHub](https://github.com/WpyGG4125) ·
[LinkedIn](https://www.linkedin.com/in/pengyue-wang/)

---

© Pengyue Wang. Individual projects carry their own licences where one applies — see
[`continuum/LICENSE`](https://github.com/PengyueW/continuum/blob/main/LICENSE) (PolyForm Noncommercial 1.0.0) and each project's README.
