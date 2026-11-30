# Harshal Mohadikar — Portfolio (Vite + React)

Your original portfolio UI (yin-yang home, split black/cream intro, particles,
astronaut, Work cards, sound bar) rebuilt on Vite with your CV content.

## Run
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run deploy    # publish dist/ to the gh-pages branch (GitHub Pages)
```

## Where to edit content
- `src/data/profile.js`   – email, GitHub, LinkedIn, CV path
- `src/data/WorkData.js`  – Work page cards
- `src/data/ExperienceData.js` – Experience + education cards
- `src/components/AboutPage.jsx`, `MySkillsPage.jsx` – about and skills text
- `src/subComponents/Avatar.jsx` – the animated avatar
- `public/Harshal_Mohadikar_CV.pdf` – the CV download

Routes use HashRouter (`/#/about`), so refresh works on GitHub Pages.


## v3 notes
- `src/assets/Images/portrait.svg` is a vector portrait traced from the CV photo.
  `src/subComponents/Avatar.jsx` adds the live eyes, blink, glasses glint, head turn and talking mouth on top.
- Colour tokens live in `src/components/Themes.js` (`palette`): orange, violet, teal, yellow, pink.
- Particle colours: `src/config/particlesjs-config*.json` (`particles.color.value`).

## v3.1 additions
- **Contact page** (`/#/contact`): sends messages through Formspree form `moedojpg`.
  Submissions appear in the form's [Formspree dashboard](https://formspree.io/forms/moedojpg/submissions)
  and are emailed to the address configured there. The form ID is set in `.env.development`
  and `.env.production`; update those values if you replace the Formspree form, then rebuild.
- **Work cards** (`src/data/WorkData.js`): add `demo`, `github`, `img` (screenshot) and `kind` per project.
  Client projects have no link on purpose; add a `demo` URL later if you decide to share it.
- **Home tech strip** and **"Currently learning" chips**: edit `tech` and `learning` in `src/data/profile.js`.

## v5: responsive + navigation
- Layouts adapt for phones (320px+), tablets, laptops, wide screens and landscape phones.
  Home uses a four-link menu on phones; Work becomes a vertical list on phones, tablets and short screens
  (and a sideways scroller on large screens); the social icons become a compact bar on phones.
- Every inner page has a **Back** button (goes to the previous page, or **Home** if the page was opened directly)
  plus the round power button, which always goes Home. Pages open at the top, and unknown links return Home.
- In-house tools (CRM, Pulse, Vault) show screenshots only, with no public links.

## v6: hero, case studies, SEO, performance, accessibility
- **Hero:** role, stack, location and a "View Work" button are visible on the home page without any click.
- **Case studies:** each project has a page at `/#/work/<slug>`. Edit them in `src/data/WorkData.js`.
  Empty sections are hidden, so add real numbers to `results` (users, time saved, records, speed-ups) when you have them.
- **Highlights:** `src/subComponents/Credibility.jsx` (GitHub numbers load live). Add `certifications`, `achievements`
  and an `availability` badge text in `src/data/profile.js`; each appears only when filled in.
- **SEO:** set `VITE_SITE_URL` in `.env.production` to your real deployed address (used for canonical, Open Graph,
  Twitter card and structured data). The preview image is `public/og-image.jpg`.
- **Performance:** inner pages and the particle effect load on demand, particles are off on phones and with reduced motion,
  the music file is smaller and only downloads when someone presses play.
- **Layout:** breakpoints are documented in `src/breakpoints.js` (360 / 600 / 900 / 1400 wide; 560 and 380 tall).
