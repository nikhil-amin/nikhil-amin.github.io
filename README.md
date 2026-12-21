# nikhilamin.com

The personal website and portfolio of **Nikhil Amin**, a Senior Java Full Stack Developer and AI builder in Bengaluru.

**Live site: [nikhilamin.com](https://nikhilamin.com)**

It covers my projects (seven live apps: CookNote, Food Exploria and Notes by Nerds, plus the serverless QuickPoll, TogetherPlan, Chat Room and WeTrack; selected GitHub repos; and Tactical Hacker), my experience and skills, my artworks, my writing (including the *Jai Veeru Java Adventures* series on Medium), my certificates and badges, and how to get in touch. My résumé can be downloaded from the site.

## Tech stack

- **HTML, CSS and JavaScript only.** No framework, no bundler, no `package.json` and no build step.
- **JavaScript as native ES modules**, loaded with `<script type="module">` from `js/main.js`.
- **Hosting on GitHub Pages**, served from the root of the `master` branch, with the custom domain set in [`CNAME`](CNAME).
- **ImageKit** hosts the artwork images and serves resized versions through URL transforms (`js/utils/imagekit.js`).
- **Google Fonts**: Fraunces, Inter and JetBrains Mono.

## Project structure

```text
.
├── index.html              # The whole page: every section, meta tags and the icon sprite
├── CNAME                   # Custom domain for GitHub Pages (nikhilamin.com)
├── favicon.ico
├── css/
│   └── main.css            # All styles
├── js/
│   ├── main.js             # Entry point; starts each feature on its own so one failure can't break the rest
│   ├── core/               # Navigation (mobile menu, scroll-spy) and reveal-on-scroll motion
│   ├── modules/            # One file per section feature: gallery, writing, certificates, contact, résumé, logos
│   ├── data/               # Content lists: artworks.js, blogs.js, certificates.js
│   └── utils/              # DOM helpers and ImageKit URL helpers
└── assets/
    ├── images/             # Portrait and the social share card (og-card.jpg)
    ├── icons/              # Favicons and avatar
    ├── logos/              # Company logos for the Experience timeline (see assets/logos/README.md)
    ├── badges/             # Certificate and badge artwork
    └── documents/          # Nikhil-Amin-Resume.pdf
```

## Run it locally

The page uses ES modules, and browsers won't load those from a `file://` path, so serve the folder over HTTP instead of opening `index.html` directly.

```bash
git clone https://github.com/nikhil-amin/nikhil-amin.github.io.git
cd nikhil-amin.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any static server works, for example `npx serve .`.

## Updating content

Most updates only touch the data files in `js/data/`:

- **Artworks:** add `{ file, w, h }` to `js/data/artworks.js`. `file` is the original image on ImageKit, and `w`/`h` are its proportions so the gallery can reserve space before it loads.
- **Articles:** add an entry to `js/data/blogs.js` with its `series`, `date`, `title` and Medium `url`.
- **Projects:** the cover's "Now live" dock, the live app cards and the "More on GitHub" repo cards are plain HTML in `index.html`. Star counts on the repo cards are typed in by hand, so update them there. Each app's icon colour is a token in `css/main.css` (`--app-cooknote` and so on), taken from that app's own site.
- **Certificates and badges:** add an entry to `js/data/certificates.js`, newest first, with an optional Credly id and badge image in `assets/badges/`.
- **Résumé:** replace `assets/documents/Nikhil-Amin-Resume.pdf`, keeping the same file name.

Experience, skills, About and Contact are written directly in `index.html`.

After changing `css/main.css` or `js/main.js`, bump the `?v=` number on its link in `index.html` so returning visitors don't get a cached copy.

## Deployment

The site is deployed by GitHub Pages straight from the `master` branch. There is no workflow and nothing to build:

1. Push to `master`.
2. GitHub Pages publishes the files as they are.
3. The `CNAME` file points the site at **[nikhilamin.com](https://nikhilamin.com)**, so `nikhil-amin.github.io` redirects there.

Keep the `CNAME` file in the repository, because removing it turns off the custom domain.

## Contact

- Website: [nikhilamin.com](https://nikhilamin.com)
- Email: [amin.nikhil@outlook.com](mailto:amin.nikhil@outlook.com)
- LinkedIn: [in/nikhilamin073](https://linkedin.com/in/nikhilamin073)

© 2026 Nikhil Amin. All rights reserved.
