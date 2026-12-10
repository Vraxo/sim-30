# SIM-30 Profile Generator

A bilingual (English / فارسی), browser-based questionnaire for mapping a character across 30 personality spectrums. The assessment runs entirely in the browser and can export a profile chart as PNG or SVG, plus score data as text.

## Use the website

Open [`index.html`](index.html) in a browser, or publish this repository with **GitHub Pages**:

1. In the repository, open **Settings → Pages**.
2. Choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
3. Visit the Pages URL GitHub displays. `index.html` is the site entry point.

Use the **EN / فا** control in the top-right to switch language. The choice is remembered in that browser. The assessment can be switched at any point without losing answers.

## Project layout

```text
index.html                  GitHub Pages entry point
css/styles.css              Responsive styling, including RTL layout
js/app.js                   Quiz flow, translations, chart rendering, exports
js/questions.js             English and Persian versions of all 30 questions
assets/images/              Existing profile artwork
assets/generated/           Local output from the Python chart tool (ignored)
docs/Personality Spectrums.md  Framework notes and spectrum reference
docs/profiles/              Sample profiles and editable template
tools/sim30_plot.py         Optional Python chart renderer
```

## Optional Python chart renderer

Install the dependencies and generate charts for the sample profiles:

```bash
python -m pip install -r tools/requirements.txt
python tools/sim30_plot.py
```

Charts are saved under `assets/generated/` (not tracked by Git). To render a custom profile, copy `docs/profiles/template.txt`, update the name and 1–5 scores, and pass the file path:

```bash
python tools/sim30_plot.py path/to/my-profile.txt
```
