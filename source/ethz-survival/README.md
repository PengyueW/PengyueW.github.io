# ETHZ Survival

A browser roguelite set at ETH Zürich. Each Adventure semester is a freshly generated building of 50 to 150 rooms. Your pens,
exam papers and debugging ducks attack on their own; you choose where to go, which doors to open (and close behind
you), what to carry and when to get out. What you carry out stays yours for the next run; die and it is gone.

All art and sound are the game's own: hand-drawn pixel sprites, procedural tile textures, a custom pixel font
(PolyPixel, with a bold display face for the logo and headings) and music and sound effects synthesised in the
browser from note data. No emoji, no system fonts, no image or audio files.

## Look and sound

- **Front door:** a log-in page on the first start (name on the student card; study offline or join a campus
  server), then a short homepage with the decorated logo over an animated Zürich-at-dusk backdrop. The study guide
  (orientation and controls, plus a campus wiki: one tab per mechanism, stats, screens, programmes, senior advice and
  buying/salvaging, with small animated windows beside the explanations), settings (music, sound effects, cutscenes, particles, screen shake) and other theme universes open as dialogs.
- **Scenes:** every map has its own loading card (the building's walls and floor, its furniture, the staff you will
  meet, the professor waiting in the dark, a campus tip). Intros per mode, professor entrances with their quips,
  graduation and exmatriculation scenes; Enter advances, Esc skips. The game waits while a scene shows.
- **Effects:** ink-splash hits, debris in the colours of what you defeated, chalk dust underfoot, swing crescents,
  projectile trails, rune circles while abilities charge, maths symbols flying off big hits.
- **Music:** an original campus march on the homepage, study-break music on your WG room, its own tune for each
  mode, an exam-hall theme with a lecture bell for professors, a graduation fanfare. Sound starts with your first key
  press or click.

## Play

Open `index.html` in any modern browser. No install, no build step, no server needed. For laptops, tablets and phones as an
installable offline app, run `npm run server` and open it over http(s): see `docs/WEBAPP.md`.

| Key | Action |
|---|---|
| WASD / arrows | move (weapons attack automatically) |
| Shift | sprint (uses stamina) |
| E / Enter | interact: doors, ground items, levers, terminals, kiosks, corpses and revive fountains |
| Space / F / R | small / big / ultimate class ability (ultimate once per round) |
| Q | auto-cast abilities on/off |
| H | eat / drink the best heal you carry |
| Tab / I | inventory (equip, use, drop) |
| M | map |
| T | open chat during a run (or use the Chat button) |
| Esc / P | pause (stats, inventory, synergies, run state) |
| 1–4 | pick a card (level-up, shop, boss reward, route, event, fountain recall) |
| R | reroll (shop, level-up) |

Moving cancels a door or terminal you are working on. Hold a spinning ability key to sweep its aim, then release
to cast. A second player on the same keyboard (archived Co-op mode) uses the arrows, right Shift, `.` (interact),
`/` and `,` (abilities) and `'` (heal); a second human in an active mode uses `;` for the ultimate.

URL options: `?theme=generic` loads the original fantasy placeholder theme (or switch it on the title screen);
`?archive=1` shows the archived v1 modes in the hub; `?debug=map&seed=123` shows the level generator's output.
Other parameters are ignored.

## Modes

| Mode | What it is |
|---|---|
| Degree (Adventure) | start fresh at semester one; endless semesters that keep getting harder; after every exam leave with sealed folders or go deeper |
| Bloodshot Tower | BA1–BA6: clear the chain to each midterm room; final exams at the top; solo or up to two AI team mates; your score earns one graded folder even on death |
| Master Semesters | unlocked by passing BA6; MA1–MA4 with two examiners per midterm room, harder hits and less regeneration; only fountains revive fallen teammates |
| Hackathon | four teams of three on a revealed 300–400-room map; mobs, elites, tasks, sponsor crates, prizes and PvP; six peacock fountains; escape waves at 6, 10 and 14 minutes; all-time records |
| archive | Degree / Study Buddies / Exchange Year / Exam Week (the v1 modes) with `?archive=1` |

## What is in a run

- **Generated levels:** branches, loops, locked doors (keys), hidden rooms behind cracked walls, Polybahn
  teleporters, furnished rooms (lecture rows, lab benches, shelves along the walls, crate piles, tables you can shoot over, rugs; single plants up to 4×4 blocks), raised platforms with stairs (high ground: +20 %
  range). Six campus biomes (HG, CAB, CHN, HCI Hönggerberg, ETH Library, ML Center), dressed with posters,
  pinboards, formula boards, periodic tables, cable trays, library carts and HG chandeliers.
- **Doors are manual** and take time to open and close; only exam halls and trap rooms lock you in. Enemies follow you
  through open doors.
- **Stress is the clock:** it rises with time, scaled by the size of the building and the semester; past 100 you burn
  out, and burnout drains faster the longer it lasts. The HUD counts down.
- **Healing is scarce:** snacks and drinks (H), heal-on-kill, life steal, rest rooms; slow regeneration.
- **Loot:** items rarely drop; stand on one and press E. Limited bag (bigger bags exist), separate slots for weapons
  and armor, materials and sparse pickup spots on desks, floors and walls. Items can roll properties; some clothing
  is department-restricted. Pets are stash items too.
- **What you keep:** Adventure starts fresh: each boss seals an exam folder; leave to grade its rewards into the
  stash. Semester gear, pets and CHF vanish at the end; death loses the folders. Tower and Hackathon extract carried
  loot and accept stash loadouts; account power applies outside Adventure.
- **Tower grades:** later semesters score far more, with a final-exam bonus. Time, rooms, secrets and team falls
  modify the score; it earns one graded folder (up to 6.0 Summa) even on burnout. No cleared floor means no folder.
- **Revive fountains:** team tower/master floors have one at the start; Hackathon has six. Press E, then pick a
  fallen buddy. Recall restores half health and recharges that fountain for 90 seconds. A dead Hackathon buddy's
  gear stays in their lootable corpse. Your own Hackathon death still ends your match.
- **Rooms:** fights, elites, challenges, kiosks (shops), Mensa (rest), library shrines, events, cages, trap rooms,
  treasure and secret rooms, a surprise oral exam. **57 active task types:** flashcards, circuit breakers, optics,
  pipe circuits, jump mazes, colour filters, logic, planned beacon runs, signpost escorts and more. Every type needs a
  decision that can be wrong: none is solved by walking alone (docs/PUZZLES.md, design rules). Full explanations stay visible. Floors 1-2
  offer Easy puzzles, 3-4 add Medium, 5+ add Hard. Caged numbers is removed; sliding/crate boards and long tours are
  archived. Tower chain rooms have a 90 % puzzle chance. Human teams solve their own puzzles; only all-bot trios
  may use AI solvers. An **Exercise Waiver** from a secret chest or shop skips the displayed puzzle once; use it
  from the bag. Generic calls it Puzzle Pass; Jianghu calls it Jade Riddle Seal.
- **Party difficulty:** Adventure and tower enemy counts, health and damage scale with the starting party size,
  including AI buddies. A trio adds one boss, sharing the party's total boss-health budget. Fallen buddies do not
  lower scaling. AI personas range from casual to veteran and sometimes keep moving in the wrong direction.
- **Pacing:** stamina returns at 5/s walking or 10/s resting; opening a door takes 1 second before exhaustion effects.
- **Room modifiers (10):** power cut (light the lamps), wet floor, chemistry fumes, overheated cables, physics demo
  (low gravity), ghosts of old exams, renovation (the floor collapses), glass facade (bouncing shots), tenured (tough
  enemies), industry sponsored (double CHF). Modified rooms pay more.
- **Build:** weapons and armor with tiers I–IV, charms, 15 stats, pets, level-ups, boss rewards and 13 **synergies**
  (own enough things with one tag, such as melee, crit or pet, and tiered bonuses switch on).
- **Class abilities:** each department has three skills (small, big, ultimate) with distinct effects and stage
  animations. Level-up choices improve owned skills to IV; training events and meditation shrines also improve
  them. Ultimates refresh each semester; Q toggles auto-cast.
- **Decisions that carry forward:** route choice after every exam (next biome + track), events with flags, pacts,
  debts, faction reputation, blueprints, a hidden boss.
- **Endings:** "Graduated!", "Graduated with distinction", "Dropped out to found a startup", "Bachelor passed!"
  (tower), getting out with the loot.

## Between runs (the hub)

- **Shelf and loadout:** the stash (All / Materials tabs), a loadout to take into the tower or Hackathon, tier
  upgrades and combining on the bench.
- **Lab workshop:** gear earns up to three star credits (×1.15 / 1.35 / 1.60 power) using campus supplies and ECTS.
- **Campus startups:** Solder & Sons, Mensa Moonshot and Polybyte Labs buy everything and sell rotating stock that
  refreshes after a completed run.
- **Campus wardrobe:** outfits per department, armor finishes, weapon skins, accessories worn over any outfit (chef
  hat, alumni cap, Polyball cape, safety goggles, campus scarf) and trails that follow you (formula, ink, chalk),
  previewed in all eight facings and sorted into tabs. Skins change no stats, stars, properties or prices. Startups
  sell some; others come from finished runs, defeated staff, passed exams or graded folders.
- **Polyterrasse:** lobby and chat (campus, run lobby and study-group channels), the **Student marketplace** (list
  shelf items into escrow; buyers pay the price, sellers receive it minus 5 % tax) and **Student associations**
  (members get +3 % XP on their next run). Everything works offline over `file://` with AI participants and
  traders.
- **Progress:** ECTS upgrades and unlocks, five heat tiers, hackathon records, the account level and a recent-runs
  list. Runs are saved at every semester start (Continue).

Rules and numbers for all of these are in [the game design](docs/GAME_DESIGN.md).

## Online (optional)

Run `npm run server` (Node ≥ 18, no dependencies) and open `http://127.0.0.1:8080`. In Polyterrasse enter a unique
name and connect to `ws://127.0.0.1:8080/ws`. For two people on one computer, use separate browser profiles (a
private window also works) and different names. Lobbies hold 12 people, three per team.

Online sharing covers lobbies, chat, trading from a separate **server vault** (issued 100 ECTS and two starter
tools once per account/theme), associations and cosmetic ownership. Runs, AI, run gear/rewards and rankings stay
local, and local shelf items or achievements can never be uploaded into the shared economy. The server keeps
accounts, vaults, escrow and associations in ignored `server/data/accounts.json`; chat and lobbies are temporary.
A lost connection falls back to offline chat; Connect retries.

The server binds loopback by default; `npm run server:lan` binds all interfaces and prints the address other
devices on the same wifi can open (single-player only: online play over the LAN still needs `wss://`). `PORT`, `HOST` and comma-separated `ALLOWED_ORIGINS` configure deployment;
remote deployments need a TLS reverse proxy and `wss://` (the client sends its account key over plain `ws://` only
to this computer). Names cap at 24 characters, messages at 240 on one line, four per five seconds per account.
All names and messages display as plain text.

### Online matches (foundation)

The server can run a match for a lobby: players pick a class (`ready`), the host starts, and the server hands out its
own seed and seating. From then on it is the clock: every 100 ms it relays one turn with every player's input; each
client runs the same deterministic simulation (`G.Lockstep`) and reports a checksum every ten turns, so the server
sees who has drifted. A player who drops is played by the bot and gets every turn replayed on reconnecting.
`tests/match.js` plays such matches headless, also through the real server over sockets. The in-browser screens for
online matches (non-blocking level-up, shop and loot overlays) are the next step; until then matches answer choice
screens by a fixed rule.

`GET /healthz` returns counters (peers, lobbies, matches, bans, memory). `npm run stress -- [seconds] [players]`
loads the gateways: file requests, hostile paths, half-open requests, bad WebSocket handshakes and frames, and a
full house of 120 players in ten matches (turn jitter, event-loop lag, memory).

## Themes and mods

`?theme=generic|eth|jianghu` picks a shipped theme (the homepage's themes dialog links them). The same dialog takes a
**mod**: a `.json` data file that renames and redraws one shipped theme (names, descriptions, icons, own pixel
sprites, a few colours, logo words, songs). A mod is never code and cannot change a rule or a number, so modded runs
count like any other. Minimal example:

```json
{ "format": 1, "id": "pirates", "name": "Pirate Cove", "base": "generic", "title": "Pirate Cove",
  "sprites": { "mod_cutlass": { "rows": ["..W..", "..W..", "..W..", ".WWW.", "..n..", "..n.."], "pal": { "W": "#eeeeff" } } },
  "names": { "weapons": { "sword": { "name": "Cutlass", "icon": "mod_cutlass" } }, "enemies": { "grunt": { "name": "Deckhand" } } },
  "words": { "currency": "Doubloons" } }
```

Fields: `names` (tables `weapons, enemies, armor, consumables, valuables, materials, bags, pets, abilities,
kitAbilities, items, characters`: `name`, `desc`, `icon`; `biomes`: `name`; `modes`: `name`, `desc`), `words`,
`colors` (`accent, currency, enemyShot, bossShot`), `title`, `subtitle`, `tagline`, `logo.lines`, `sprites`
(`mod_…` ids, up to 32×32, palette letters of `js/engine/core/pixel.js` or own `pal`), `songs` (replace a song of the
base). Anything else in the file is refused with the reason.

## Fair play and security

[docs/SECURITY.md](docs/SECURITY.md) records the audit: every input, sink and trust boundary with each finding's
status. The page runs under a strict Content-Security-Policy (own scripts and styles only), URL options are
whitelisted, theme content is frozen after load, and the save is signed and schema-checked on every load: a damaged
or edited save still loads with unknown ids and impossible values reset, and an edited one shows an *unverified*
notice in the hub. Local data is never trusted by the server.

An anti-cheat agent watches every run for states the rules cannot produce (moving faster than possible, stats that
differ from the build, currency or items from nowhere, more gear than the slots hold, impossible damage, a game
clock faster than real time). Such a run is *annulled* (ETH) / *voided* (generic): it pays nothing, sets no
records and is listed in the hub history with the reasons. Normal play never triggers it; every bot run in the test
suite checks that. Further checks: health, stamina or invulnerability beyond the build, standing inside walls,
debug switches in the browser.

After boot the engine is **sealed**: every engine function is read-only and fingerprinted, the console handle is
gone. A **watchdog** rescans every few seconds (also in menus): changed code or systems, unlocked functions, browser
clocks and timers replaced by a script, two wall clocks that disagree. A finding voids the current and every later
run of the session. `?debug=dev` is the developer mode: the engine stays open (`G.instance`), and runs pay nothing.
The server has its own watchdog: malformed or flooding requests, refused inputs and drifted match state are strikes;
twelve in a minute close the connection and ban the address for five minutes; one address holds at most eight
connections.

In the PvP arena (Hackathon / Arena Raid / Grand Tournament) **fair power** applies: whatever a player brings from
the stash counts for at most +35 % damage and toughness against a fresh start; what is earned inside the match keeps
full strength.

## Develop

- `npm test`: content validation for every theme pack (sprites, font coverage, no emoji), generator property tests
  over thousands of seeds (all three layouts, obstacles, platforms), collision and heights, doors, stamina,
  inventory, extraction and saves, enchanting, merchants, class kits, tower grades and master rules, fountains and
  corpses, large-map PvPvE, every puzzle solved by solo and team bots, stress and burnout, social/exchange/cosmetic
  transactions over offline and real loopback servers, security and anti-cheat checks, bot runs through every mode
  and performance budgets (Node ≥ 18, no dependencies; several minutes). `node tests/run-tests.js <name filter>`
  runs a subset; `STRICT_CONTENT=1 npm test` makes any write to frozen content throw.
- The engine (`js/engine/`) is a theme-agnostic library; a theme is a data file in `js/content/` (see `eth.js`, a
  reskin of `generic.js`). Every script is listed once, in load order, in `js/manifest.js`.
- `npm run balance -- <theme> <character|all> <seeds> --mode adventure|tower|master|hackathon [--policy mixed|dive|explore]
  [--team 1-3] [--geared] [--leave N] [--archetype melee|ranged|crit|tank|pet|all] [--guild] [--god]`: per-level
  report from bot runs (tower/master add score and grade, Hackathon rank and points). `--geared` brings a typical
  stash loadout (class weapons II ★1, the best wearable armor II, two heals); master is unlocked in the tool's
  temporary save. The latest pass is recorded in [docs/DEVLOG.md](docs/DEVLOG.md) (Step 54).
- `npm run stress`: the gateway load test (above). Graphics quality (`Settings → Graphics`: auto, high, medium, low)
  lowers render resolution, particles and shadows on slow machines; auto follows measured frame times.
- Docs: [game design](docs/GAME_DESIGN.md) · [game plan and milestones](docs/GAME_PLAN.md) ·
  [implementation paths](docs/IMPLEMENTATION_PATHS.md) · [security audit](docs/SECURITY.md) · [dev log](docs/DEVLOG.md) ·
  [temporary playtesting checklist](docs/PLAYTEST_CHECKLIST_TEMP.md) · contributor rules in
  [CLAUDE.md](CLAUDE.md).
