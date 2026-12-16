# Curated Character Database

This database is designed to fill the **150 individual level cells** in SIM-30 (30 spectrums × 5 levels) before expanding into a broad catalogue.

## Curation rules

1. **Choose for coverage.** Prefer a character who credibly represents a level that is not yet covered, rather than adding another example of a level we already have.
2. **Evidence every assignment.** Each character may cover several levels, but each spectrum assignment needs its own rationale and supporting evidence.
3. **Do not invent completeness.** A spectrum omitted from a character record is unassessed. It is not Level 3, and it must not count toward coverage.
4. **Distinguish evidence from interpretation.** Published or crowd-sourced character ratings can support an assignment, but translating them into a SIM-30 level remains a curatorial judgment.
5. **Prefer converging evidence.** An exact descriptor match is strongest when supported by related descriptors or recurring canonical behaviour. Record the source, metric, sample size, and limitations.
6. **Avoid redundant additions.** A new character should fill an uncovered cell or materially improve the evidence for a weakly supported cell.

## Data layout

- `characters.json` is the source of truth. It stores character identity, level assignments, evidence, and source references.
- `coverage.md` is the human-readable 30 × 5 coverage ledger. Update it whenever `characters.json` changes.
- The existing `docs/profiles/*.txt` files are chart-generator examples. They are not counted as curated database entries until their individual ratings have been reviewed and sourced.

## Confidence

- **High:** a direct descriptor or very close equivalent is rated for the character, with corroborating evidence.
- **Medium:** several relevant sources support the level, but no direct matching rating exists.
- **Low:** the assignment is plausible but rests on limited, ambiguous, or conflicting evidence. Low-confidence assignments should not be used to claim a cell is covered.

The current entry establishes the first cell: **Extraversion — Level 1 (Gregarious)**. The other 29 spectrums for that character remain unassessed.
