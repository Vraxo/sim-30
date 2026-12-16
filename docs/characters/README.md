# SIM-30 Character Profiles

The Character Atlas uses one canonical character database under `data/characters/`. The files in this documentation directory are explanatory documentation and historical curation records; they are **not a second copy of the live database**.

## Canonical profile data

- [Character index](../../data/characters/index.json) lists all character identity records and the profile/model files.
- [Character identity records](../../data/characters/characters/) contain names, source materials, appearance details, and portrait references.
- [Complete profiles](../../data/characters/profiles.json) contains one 30-dimensional profile for every character ID.
- [Profile model](../../data/characters/profile-model.json) defines the canonical dimensions and their five levels.
- [Source register](../../data/characters/sources.json) records external sources used by the curated data.

The Atlas loads the index at runtime and follows its paths. Edit the canonical files under `data/characters/`; do not create parallel copies under `docs/characters/`.

## Scoring

Profiles are curator-assigned ordinal interpretations of established character portrayals. Crowd-sourced character descriptions can inform a judgment when relevant, but their 1–100 averages are **not** mechanically converted into SIM-30 scores.

These are editorial character profiles, not official, clinical, or independently validated psychometric measurements. A score of 3 is an intentional midpoint judgment; it is never used as a default for missing data.

The source data for supplementary descriptive ratings is the [OpenPsychometrics Statistical Which Character dataset](https://openpsychometrics.org/tests/characters/data/), with methodology documented [here](https://openpsychometrics.org/tests/characters/documentation/).

## Portrait rights

Third-party portrait copyright and reuse permissions remain unverified unless a record documents reliable permission. A working image URL or a local copy is not evidence of reuse permission.

## Legacy representative assignments

The files under [assignments/](assignments/) preserve the earlier representative-level curation and its source evidence. They are retained for historical reference only; they no longer determine character profiles, Atlas filters, or profile completeness.
