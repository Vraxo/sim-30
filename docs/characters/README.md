# SIM-30 Character Profiles

The Character Atlas uses one canonical character database under `data/characters/`. The files in this documentation directory are explanatory documentation and historical curation records; they are **not** a second copy of the live database.

## Canonical profile data

- [Character index](../../data/characters/index.json) lists all character records and the shared profile model.
- [Character records](../../data/characters/characters/) each contain identity, source materials, portrait references, their complete `sim30_profile.scores`, and per-dimension score provenance.
- [Profile model](../../data/characters/profile-model.json) defines the canonical dimensions and their five levels.
- [Source register](../../data/characters/sources.json) defines source IDs that evidence records may reference.

The Atlas loads each character record directly; its scores live in that same JSON file. There is no separate profile-score database to keep synchronized. Edit the canonical files under `data/characters/`; do not create parallel copies under `docs/characters/`.

## Database validation

Run the repository's validator from the project root:

```sh
node scripts/validate-character-database.mjs
```

It checks JSON parsing, index uniqueness and consistency, orphaned character files, profile-model compatibility, exact score coverage, score ranges, score-provenance coverage, registered evidence references, and local portrait references. The expected score dimensions and valid range are read from `profile-model.json`, so adding a character or evolving the model does not require maintaining a second hard-coded list. The same command runs in GitHub Actions for every pull request and every push to `main`.

## Score provenance

Each `sim30_profile.score_provenance` entry is keyed by the same dimension ID as its score:

```json
{
  "method": "curator-estimate",
  "confidence": "unassessed",
  "evidence": []
}
```

- `method`: `curator-estimate`, `source-derived`, or `mixed`.
- `confidence`: `unassessed`, `low`, `medium`, or `high`.
- `evidence`: concise references to registered sources, each with `source_id`, a locator (episode, scene, chapter, page, or dataset field), and a short note describing what it supports.
- `rationale`: required once confidence is assessed; one concise sentence explaining the score in relation to the dimension's level descriptions.

**Current state:** all existing scores remain curator estimates, and all 1,350 provenance entries are explicitly marked `unassessed`. This is deliberate. The current records identify works and general source pages, but do not yet contain dimension-specific scene/page evidence for every judgment. We do not invent evidence, rationales, or confidence ratings merely to make the records look complete.

The OpenPsychometrics dataset is supplementary descriptive context only. Its 1–100 crowd ratings are not SIM-30 scores and must not be represented as direct derivations. Mark a score `source-derived` only when a source actually supports that specific dimension and value; otherwise retain `curator-estimate` and cite any relevant evidence as supporting context.

When reviewing a score, add evidence with a registered `source_id`, a precise locator, and a short note. Then set a confidence level and add a concise rationale. Confidence is about the strength and consistency of the evidence for that particular dimension—not confidence in the character overall.

## Scoring limitations

Profiles are interpretive character assessments, not official, clinical, or independently validated psychometric measurements. A value of 3 is a deliberate midpoint judgment, not a fallback for missing data.

The source data for supplementary descriptive ratings is the [OpenPsychometrics Statistical Which Character dataset](https://openpsychometrics.org/tests/characters/data/), with methodology documented [here](https://openpsychometrics.org/tests/characters/documentation/).

## Portrait rights

Third-party portrait copyright and reuse permissions remain unverified unless a record documents reliable permission. A working image URL or a local copy is not evidence of reuse permission.

## Legacy representative assignments

The files under [assignments/](assignments/) preserve the earlier representative-level curation and its source evidence. They are retained for historical reference only; they no longer determine character profiles, Atlas filters, or profile completeness.
