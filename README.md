# Arabic Journal Compass | بوصلة المجلات العربية

Journal recommender for researchers who publish in Arabic, built on the OpenAlex snapshot of 14 October 2026
(Big Data Analytics 700201, Palestine Ahliya University). It is a static web app: the ALS journal vectors are
loaded in the browser and each visitor's profile is turned into a vector on their own device.
It installs as an app on phones (Add to Home Screen) and works offline after the first visit.

Live: https://ismailzamareh.github.io/arabic-journal-compass/

## Files

| File | Content |
|---|---|
| `index.html` | the whole app (HTML, CSS, JavaScript) |
| `data/*.json` | exported by notebook `10_web_export.ipynb` |
| `manifest.webmanifest`, `sw.js`, `icons/` | installable app and offline cache |

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Update the data

Run `10_web_export.ipynb`, copy `journals.json`, `factors.json`, `model.json` and `authors.json` from
`results/10_web_export/` into `data/`, and change `CACHE` in `sw.js` (for example `ajc-v2`) so phones
fetch the new files.
