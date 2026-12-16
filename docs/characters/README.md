# SIM-30 Character Profiles

The Character Atlas uses one canonical character database under `data/characters/`. The files in this documentation directory are explanatory documentation and historical curation records; they are **not** a second copy of the live database.

## Canonical profile data

- [Character index](../../data/characters/index.json) lists all character records and the shared profile model.
- [Character records](../../data/characters/characters/) are grouped into one folder per fictional universe or franchise. Each JSON file contains identity, source materials, portrait references, and its complete `sim30_profile`. The index stores the exact path, so consumers do not need to infer paths from folder names.
- [Profile model](../../data/characters/profile-model.json) defines the canonical dimensions and their five levels.

Each dimension's score and rationale belong together in `sim30_profile.scores`:

```json
{
  "Assertiveness": {
    "value": 2,
    "rationale": "Challenges Bruce directly when safety or judgment requires it, while remaining respectful."
  }
}
```

- `value`: the integer score, from 1 to 5.
- `rationale`: one concise explanation of that score. It is optional while a profile is awaiting review; do not invent one to fill a gap.

There is no separate provenance object. Scores are interpretive character assessments, not mechanically derived from source ratings.

## Database validation

Run the repository's validator from the project root:

```sh
node scripts/validate-character-database.mjs
```

It checks JSON parsing, index uniqueness and consistency, orphaned character files, profile-model compatibility, exact score coverage, score ranges, rationale shape, and local portrait references. The expected score dimensions and valid range are read from `profile-model.json`. The same command runs in GitHub Actions for every pull request and every push to `main`.

## Ben 10 franchise coverage

The `ben-10/` folder contains the principal cast and major recurring allies and antagonists across the original series, *Alien Force*, *Ultimate Alien*, *Omniverse*, and the 2016 reboot. Ben's Omnitrix transformations are not separate character profiles; the records represent distinct narrative characters. Scores are first-pass editorial interpretations and currently have no per-dimension rationales.

## Scoring limitations

Profiles are interpretive character assessments, not official, clinical, or independently validated psychometric measurements. A value of 3 is a deliberate midpoint judgment, not a fallback for missing data.

## Portrait rights

Third-party portrait copyright and reuse permissions remain unverified unless a record documents reliable permission. A working image URL or a local copy is not evidence of reuse permission.

## Legacy representative assignments

The files under [assignments/](assignments/) preserve earlier representative-level curation and source evidence. They are retained for historical reference only; they no longer determine character profiles, Atlas filters, or profile completeness.
