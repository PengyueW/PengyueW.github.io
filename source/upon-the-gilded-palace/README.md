# Upon the Gilded Palace (金銮殿上)

A 2.5D top-down roguelike RPG set in Tang-dynasty Chang'an, ~750 CE. A closed simulation
sandbox with total player freedom bounded by historical inertia, **deep generative**
content (item lore, dialogue, consequences, a death Chronicle), and a **baked-in local
LLM** so generation runs offline on the player's own CPU/GPU — no API key, no network.

Full design lives in [`design/`](design/) — start with [`design/README.md`](design/README.md).
The local-inference design + model comparison is [`design/09-local-inference.md`](design/09-local-inference.md).

---

## What exists today

The **generation pipeline** is implemented and runnable as a headless tryout — the
riskiest, most novel system, proven before the rest of the game is built.

```
sim/                  Core C# library (net9.0) — NO Godot, NO third-party deps, offline-testable
  Generation/         The deep-generative layer (the part you can run now)
    GenTypes.cs           ILocalModelProvider + request/result types
    Situation.cs          input: what happened + world-state slice
    PromptBuilder.cs      system/user prompts + GBNF grammar loading
    Proposal.cs           propose/dispose proposal + EffectType vocabulary
    ProposalValidator.cs  the validation gauntlet (clamp magnitudes, reject anachronisms)
    ModelRegistry.cs      loads models.json, resolves role→model per hardware tier
    HardwareProbe.cs      VRAM/RAM detection → Low/Mid/High tier
    MockProvider.cs       offline stand-in model (runs the whole pipeline, no download)
    GenerationService.cs  routes roles (2-role split) + prompt-hash cache
    models.json           model tier manifest (Qwen2.5 fast / DeepSeek reason)
    Grammars/proposal.gbnf  grammar that forces schema-valid proposals at the sampler
demo/                 Runnable console tryout (uses MockProvider — offline, instant)
sim.llama/            OPT-IN real inference (embedded llama.cpp via LLamaSharp)
UponTheGildedPalace.sln  Sim + Demo (Sim.Llama is opt-in; kept out so the sln builds offline)
```

The rest of the game (Godot client, ECS world, rendering, the city sim) is specified in
`design/` and not yet scaffolded — see [`design/08-roadmap-and-risks.md`](design/08-roadmap-and-risks.md).

---

## Run the tryout demo (offline, no model needed)

Requires the .NET 9 SDK.

```bash
cd demo
dotnet run
```

It walks through, end to end:
1. **Hardware probe → tier** (Low/Mid/High).
2. The **2-role split** — which model serves Flavor/Dialogue (Qwen2.5) vs
   Consequence/Chronicle (DeepSeek-R1-Distill).
3. **Propose/dispose**: a situation → a grammar-shaped proposal of `{narration, effects}`.
4. The **validation gauntlet** *clamping* an out-of-range reputation hit (`-80 → -25`) and
   *rejecting* an anachronistic effect (a matchlock pistol in 750 CE).
5. **Caching** — a repeated call returns instantly (`FromCache`), i.e. deterministic on reload.
6. **Fast-role item flavor** as plain text.

Flags: `--tier low|mid|high` (override detection), `--cpu` (ignore GPU).

---

## Switch to a real local model

The demo uses a mock by default. To run actual Qwen2.5 / DeepSeek inference on your
hardware, see [`demo/README.md`](demo/README.md) and [`sim.llama/README.md`](sim.llama/README.md).
Short version: enable the `sim.llama` project, build with the `USE_LLAMA` constant, and
pass `--model /path/to/qwen2.5-7b-instruct-Q4_K_M.gguf`.

---

## Build everything

```bash
dotnet build UponTheGildedPalace.sln    # Sim + Demo (offline)
```
