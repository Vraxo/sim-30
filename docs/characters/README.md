# SIM-30 Character Profiles

The Character Atlas now stores a **complete 30-dimensional SIM-30 profile for every character**.

## Profile data

- `data/characters/profiles.json` contains one profile for each character ID.
- Every profile contains exactly 30 integer scores, keyed by the canonical SIM-30 dimension IDs.
- Every score is on the existing 1–5 scale. The dimension order and level labels are defined in `profile-model.json`.
- `index.json` points to the character identity records, the profile database, and the shared profile model.
- The Atlas uses these complete profiles for character details, dimension filters, and score distributions.

## Scoring

Profiles are curator-assigned ordinal interpretations of established character portrayals. Crowd-sourced character descriptions can inform a judgment when relevant, but their 1–100 averages are **not** mechanically converted into SIM-30 scores.

These are editorial character profiles, not official, clinical, or independently validated psychometric measurements. A score of 3 is an intentional midpoint judgment; it is never used as a default for missing data.

The source data for supplementary descriptive ratings is the [OpenPsychometrics Statistical Which Character dataset](https://openpsychometrics.org/tests/characters/data/), with methodology documented [here](https://openpsychometrics.org/tests/characters/documentation/).

## Character identity and portraits

Identity, work, appearances, source pages, and optional portraits remain in the individual files under `data/characters/characters/`. The documentation copies under `docs/characters/characters/` mirror those identity records.

Third-party portrait copyright and reuse permissions remain unverified unless a record documents reliable permission. A working image URL is not evidence of reuse permission.

## Legacy representative assignments

The files under `assignments/` preserve the earlier representative-level curation and its source evidence. They are retained for historical reference only; they no longer determine character profiles, Atlas filters, or profile completeness.
