# Sanad Scholar | سَنَد

Evidence-based journal recommendations for researchers in the Arab region · ترشيح مجلات مبني على الأدلة.
Built on the OpenAlex snapshot of 14 October 2026 (Big Data Analytics 700201, Palestine Ahliya University),
by Ismail Zamareh · أ. إسماعيل زماعره.

It is a static web app: the ALS journal vectors are loaded in the browser and each visitor's profile is turned
into a vector on their own device. It installs as an app on phones (Add to Home Screen) and works offline after
the first visit. Arabic (RTL) and English (LTR), light and dark themes.

Live: https://ismailzamareh.github.io/arabic-journal-compass/

## Files

| File | Content |
|---|---|
| `index.html` | page and JavaScript (design from Google Stitch, rebuilt with Tailwind) |
| `app.css` | compiled Tailwind stylesheet (no CDN, so it works offline) |
| `fonts/` | IBM Plex Sans Arabic, Inter, IBM Plex Mono (self-hosted) |
| `data/*.json` | study model (Arabic-language journals), exported by notebook `10_web_export.ipynb` |
| `data_all/*.json` | wider model: 41,123 journals in any language used by authors at Arab institutions (notebook `11_wider_model.ipynb`) |
| `dir/` | searchable author directory: `n_*.json` name index split by name prefix, `c*.json` histories in blocks of 2,000 authors |
| `manifest.webmanifest`, `sw.js`, `icons/` | installable app and offline cache |

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Update the data

Copy the new JSON files into `data/`, `data_all/` or `dir/`, and change `CACHE` in `sw.js`
(for example `sanad-v4`) so phones fetch the new files.
