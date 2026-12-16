# Curated Character Database

This database is designed to fill the **150 individual level cells** in SIM-30 (30 spectrums × 5 levels) before expanding into a broad catalogue.

## Curation rules

1. **Choose for coverage.** Prefer a character who credibly represents a level that is not yet covered, rather than adding another example of a level we already have.
2. **Evidence every assignment.** Each character may cover several levels, but each spectrum assignment needs its own rationale and supporting evidence.
3. **Do not invent completeness.** A spectrum omitted from a character record is unassessed. It is not Level 3, and it must not count toward coverage.
4. **Distinguish evidence from interpretation.** Published or crowd-sourced character ratings can support an assignment, but translating them into a SIM-30 level remains a curatorial judgment.
5. **Prefer converging evidence.** An exact descriptor match is strongest when supported by related descriptors or recurring canonical behaviour. Record the source, metric, sample size, rank, and standard deviation.
6. **Avoid redundant additions.** A new character should fill an uncovered cell or materially improve the evidence for a weakly supported cell.

## Eligible source material

There is **no preferred or restricted medium**. Any fictional character is eligible, including characters originating in novels, short stories, manga, anime, comics, graphic novels, films, television, video games, visual novels, theatre, radio dramas, web fiction, and other narrative media.

Do not favor a character merely because their work is famous, accessible, or frequently adapted. Select the most quintessential representative of the specific SIM-30 level, based on their established characterization and the available evidence.

When a character has multiple adaptations, identify the version being assessed when portrayals differ materially. Do not treat adaptations as separate characters unless they are meaningfully distinct interpretations.

The initial Extraversion set spans five separate works: `Friends`, `The Office` (US), `The Lord of the Rings`, `The Matrix`, and `Mr. Robot`. This is a useful starting spread, not a requirement that every future level use a different medium or franchise.

## Level calibration

- **Levels 1 and 5:** require strong evidence for an extreme descriptor, ideally supported by other relevant measures.
- **Levels 2 and 4:** represent a clear directional lean that does not reach the corresponding extreme.
- **Level 3:** should genuinely sit near the midpoint. For Extraversion, the SIM-30 label *Amiable* also implies warmth and approachability, so a midpoint social score should be considered alongside interpersonal descriptors.
- There are no universal numeric cutoffs translating external scores into SIM-30 levels. Assignments are curatorial interpretations, not direct conversions.

## Confidence

- **High:** a direct descriptor or very close equivalent is rated for the character, with corroborating evidence.
- **Medium:** several relevant sources support the level, but no direct matching rating exists.
- **Low:** the assignment is plausible but rests on limited, ambiguous, or conflicting evidence. Low-confidence assignments do not count toward coverage.

## Data layout

- `index.json` is a lightweight manifest. Each entry points to one file under `characters/`, with exactly one character identity record per JSON file. The browser loads these records concurrently and joins assignments by stable character ID.
- `sources.json` stores shared evidence-source metadata once.
- `assignments/social.json`, `assignments/internal.json`, and `assignments/mind.json` store spectrum assignments, rationales, confidence, and descriptor-level evidence, linked to characters by `character_id`. Each assignment belongs to the category containing its spectrum.
- `source_materials` records the work a character originates from and any directly relevant adaptation, with type, creator, year, and an optional URL. Use `appearances` for additional adaptations or appearances that are not the character's origin.
- Each character may have an optional `image` URL in their own JSON record. Third-party image copyright and reuse permissions must be treated as unverified unless the record contains a reliable license or permission statement. A working URL is not evidence of permission. Do not describe third-party images as project-owned or freely reusable.
- The existing files under `assets/images/characters/` are legacy project illustrations. They are not photographic portraits and should not be substituted when a real in-character photograph is specifically required. If a character has no suitable image, the interface falls back to initials.
- For locally hosted portraits, use only project-created assets or images with a verifiable license/permission that allows repository redistribution. Record creator, source, license, attribution requirements, and any relevant restrictions alongside the image.
- Each character's `source_page` points to their individual external statistics page. Shared dataset and methodology metadata lives in `sources.json`.
- `coverage.md` is the human-readable 30 × 5 coverage ledger. Update it whenever character identities or assignment files change.
- The existing `docs/profiles/*.txt` files are chart-generator examples. They are not counted as curated database entries until their individual ratings have been reviewed and sourced.

## Current state

All five Extraversion levels now have an initial representative:

1. Level 1 — Joey Tribbiani: Gregarious
2. Level 2 — Jim Halpert: Sociable
3. Level 3 — Samwise Gamgee: Amiable (medium confidence)
4. Level 4 — Neo: Reserved
5. Level 5 — Elliot Alderson: Reclusive

All five Assertiveness levels now also have an initial representative:

1. Level 1 — Miranda Priestly: Forceful
2. Level 2 — Steve Rogers (MCU): Confident
3. Level 3 — Data: Poised (medium confidence; limited direct assertiveness sample)
4. Level 4 — Waymond Wang: Accommodating (medium confidence)
5. Level 5 — Milhouse Van Houten: Yielding

All five Leadership levels now have an initial representative:

1. Level 1 — Logan Roy: Commanding (medium confidence)
2. Level 2 — Professor X: Guiding (medium confidence)
3. Level 3 — Jean-Luc Picard: Collaborative (medium confidence)
4. Level 4 — Ted Lasso: Supportive (high confidence)
5. Level 5 — Butters Stotch: Submissive (high confidence)

All five Competition levels now have an initial representative:

1. Level 1 — Azula: Cutthroat (high confidence)
2. Level 2 — Pete Mitchell: Ambitious (high confidence)
3. Level 3 — Angela Moss: Cooperative (medium confidence; near-midpoint competition rating)
4. Level 4 — Derrial Book: Supportive (medium confidence)
5. Level 5 — Janet: Altruistic (high confidence)

All five Antagonism levels now have an initial representative:

1. Level 1 — Joffrey Baratheon: Combative (high confidence)
2. Level 2 — Dr. Gregory House: Antagonistic (medium confidence)
3. Level 3 — Jean-Luc Picard: Diplomatic (medium confidence)
4. Level 4 — Deanna Troi: Compassion (high confidence)
5. Level 5 — Samwell Tarly: Cooperation (high confidence)

All five Bluntness levels now have an initial representative:

1. Level 1 — Eric Cartman: Brutal (high confidence)
2. Level 2 — Ron Swanson: Direct (high confidence)
3. Level 3 — Dr. Spencer Reid: Honest (medium confidence)
4. Level 4 — Iroh: Considerate (high confidence)
5. Level 5 — Alfred Pennyworth (Nolan films): Polite (high confidence)

All five Playfulness levels now have an initial representative:

1. Level 1 — Pinkie Pie: Light-hearted (high confidence)
2. Level 2 — Jake Peralta: Fun-loving (high confidence)
3. Level 3 — Harry Potter: Engaged (medium confidence)
4. Level 4 — Hermione Granger: Responsible (high confidence)
5. Level 5 — Severus Snape: Stern (high confidence)

All five Honesty levels now have an initial representative:

1. Level 1 — Kaylee Frye: Transparent (high confidence)
2. Level 2 — Ron Swanson: Candid (high confidence)
3. Level 3 — Dr. Spencer Reid: Straightforward (medium confidence)
4. Level 4 — Sherlock Holmes: Reserved (medium confidence)
5. Level 5 — Petyr Baelish: Evasive (high confidence)

All five Trust levels now have an initial representative:

1. Level 1 — Kenneth Parcell: Credulous (high confidence)
2. Level 2 — Ned Flanders: Trusting (high confidence)
3. Level 3 — Data: Discerning (medium confidence)
4. Level 4 — Dr. Gregory House: Skeptical (high confidence)
5. Level 5 — Nick Fury (MCU): Suspicious (high confidence)

All five Arrogance levels now have an initial representative:

1. Level 1 — Joffrey Baratheon: Ego (high confidence)
2. Level 2 — Gaston: Pride (high confidence)
3. Level 3 — Jean-Luc Picard: Confident (medium confidence)
4. Level 4 — Iroh: Modesty (high confidence)
5. Level 5 — Milhouse Van Houten: Self-Doubt (high confidence)

All five Emotion levels now have an initial representative:

1. Level 1 — Lorna Morello: Passionate (high confidence)
2. Level 2 — Deanna Troi: Empathetic (high confidence)
3. Level 3 — Data: Reasoned (high confidence)
4. Level 4 — Sheldon Cooper: Analytical (medium confidence)
5. Level 5 — The Operative (*Serenity*): Detached (high confidence)

The remaining 19 spectrums are unassessed. The database currently covers 55 / 150 level cells. These are initial evidence-backed selections, not a complete character catalogue.

## Character records and portraits

The canonical runtime database is published from `data/characters/`: `index.json` is the lightweight manifest, with one independent JSON file per character under `characters/`, plus shared sources and category assignments. The documentation and curation notes remain under `docs/characters/`. The documentation character JSON files mirror the runtime records. Additions are incremental: add one record under `data/characters/characters/`, one manifest entry in `data/characters/index.json`, and update the corresponding documentation mirror.

Portraits are optional. The runtime data currently includes externally hosted third-party images whose reuse rights have not all been verified. Local SVG portraits are legacy project illustrations, not official character artwork or actor photographs. Do not treat them as photographic substitutes. When a suitable, rights-cleared portrait is unavailable, leave the image unset and let the interface use its initials fallback.
