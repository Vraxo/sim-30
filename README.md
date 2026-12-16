# 🌐 SIM-30

**The Social–Internal–Mind 30-Spectrum Framework**

This repository is the official, canonical home of SIM-30: its framework, spectrum definitions, assessment, example profiles, and supporting tools. The browser assessment is one way to explore the model; it is not the model itself.

## 🧠 The framework

SIM-30 describes a profile across **30 spectrums** in three categories:

| Category | Spectrums | Focus |
| --- | ---: | --- |
| Social | 10 | Interpersonal dynamics and how a person relates to others |
| Internal | 14 | Emotional energy, impulses, drives, and inner equilibrium |
| Mind | 6 | Cognitive and information-processing styles |

Each spectrum uses five descriptive levels along an activation-to-restraint axis: Level 1 represents the active, expressive pole; Level 5 represents the restrained pole; and Level 3 is the midpoint. The model summarizes category averages as a three-letter **SIM Signature**: A (active), B (balanced), or R (restrained), in Social–Internal–Mind order.

**Read the [complete SIM-30 framework and spectrum reference](docs/Personality%20Spectrums.md)** for the full tables, pole descriptions, and guidance for interpreting profiles.

SIM-30 is an interpretive profile framework, not a clinical or diagnostic assessment.

The [Character Atlas documentation](docs/characters/README.md) explains the canonical database in `data/characters/`, where each character JSON stores its own complete 30-dimensional profile alongside its identity and source metadata. The Atlas can filter and compare characters across any spectrum and score.

## 🧭 Explore a profile

The repository includes a bilingual English / فارسی browser assessment and a searchable **Character Atlas**. The assessment covers all 30 spectrums, supports right-to-left Persian layout, and can export a profile chart as PNG or SVG and the scores as text. The Atlas explores complete 30-point profiles for fictional characters, with filters and score distributions across all dimensions. The selected language is remembered in the browser.

- For a local preview, run `python -m http.server 8000` from the repository root and open `http://localhost:8000` (the Atlas loads its JSON database over HTTP).
- Enable GitHub Pages to host the site online. In **Settings → Pages**, select **Deploy from a branch**, then choose `main` and `/ (root)`.

## 📂 Repository contents

```text
index.html                     Browser assessment entry point
css/tokens.css                 Shared design tokens
css/assessment.css             Assessment and shared interface styles
css/atlas.css                  Character Atlas styles
js/assessment/assessment.js    Assessment flow and UI orchestration
js/assessment/copy.js          English and Persian interface copy
js/assessment/questions.js     English and Persian question data
js/assessment/chart.js         SVG profile chart generation
js/assessment/exports.js       PNG, SVG, and text exports
js/atlas/atlas.js               Character Atlas, filters, coverage, and evidence views
assets/images/                 Existing profile artwork
assets/generated/              Local Python chart output (Git-ignored)
docs/Personality Spectrums.md  Full framework and spectrum reference
docs/characters/               Curated character database and coverage ledger
docs/profiles/                 Example chart profiles and editable template
tools/sim30_plot.py            Optional Python chart renderer
tools/requirements.txt         Renderer dependencies
```

## 🛠️ Generate charts from profile files (optional)

Install the renderer dependencies and generate charts for the example profiles:

```bash
python -m pip install -r tools/requirements.txt
python tools/sim30_plot.py
```

Charts are saved under `assets/generated/` and are not tracked by Git. To create a custom profile, copy `docs/profiles/template.txt`, update the name and 1–5 scores, then pass the file path:

```bash
python tools/sim30_plot.py path/to/my-profile.txt
```
