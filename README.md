# Siti Tirta Dinar — Portfolio

Personal portfolio website of Siti Tirta Dinar, UI/UX & Product Designer.

Static site — plain HTML, CSS and JavaScript. No build step, no dependencies.

## Structure

```
.
├── index.html        # all page markup
├── css/
│   └── style.css     # all styles
├── js/
│   └── main.js       # all scripts (case studies, slider, motion)
├── src/
│   ├── img/          # cover images, UI kit covers, portrait
│   │   └── p/        # project screens
│   └── vid/          # case study videos + posters
├── vercel.json       # Vercel config (cache headers)
└── README.md
```

## Run locally

No build needed. Open a local server from the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Opening `index.html` directly with `file://` also mostly works, but a server is
closer to how it behaves once deployed.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty
   — this is a static site, Vercel serves the root folder as-is.
4. Deploy.

Every push to the default branch redeploys automatically.

## Adding a video to the "Watch the Work" section

Put the `.mp4` and a poster image in `src/vid/`, then add an entry to the
`REELS` array near the top of the video section in `js/main.js`:

```js
const REELS = [
  { src: 'src/vid/tawreed.mp4', poster: 'src/vid/tawreed-poster.webp',
    title: 'Tawreed', sub: 'UI/UX case study · Procurement app', link: '#etimad' },
];
```

With more than three entries the row turns into a slider automatically.
