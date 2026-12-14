# Koine Greek — from zero

A complete first-year Koine course as an offline, installable web app (PWA).
No build step, no dependencies, no accounts, no network calls. Everything you
do is stored in your browser's `localStorage` under one key, `koine.v1`.

## What's in it

- **45 lessons in 8 units**, from "this is an alpha" to reading the Prologue of
  John, the opening of Genesis in the Septuagint, Mark, the Lord's Prayer,
  Psalm 22 (LXX) and the Didache.
  - 0 Sounds and Letters · 1 The Sentence: Nouns and Being · 2 First Declension,
    Adjectives, Prepositions · 3 The Present System · 4 Pronouns and the Aorist ·
    5 Third Declension and the Perfect · 6 Beyond the Indicative ·
    7 μι-Verbs, Syntax, and Real Texts
- **204 vocabulary words**, ordered by frequency, tagged GNT / LXX / Fathers,
  with English derivatives.
- **56 paradigm tables** (635 cells), all of them drillable, not just readable.
- **6 parsed passages, 25 verses, 341 words** — tap any word for its lexical
  form, full parsing and gloss.
- **Spaced repetition** (SM-2, three grades) over vocabulary, parsing and
  translation. Every lesson feeds the review queue.
- Erasmian and restored-Koine pronunciation, dark and light themes.

## Running it

Any static server will do. A dependency-free one is included:

```bash
node serve.mjs 8777
```

Then open `http://localhost:8777`. The service worker is deliberately **off** on
localhost, so edits show up on reload instead of being served from a stale
cache.

## Installing it on your phone

Browsers only enable service workers and the install prompt on a secure origin,
which in practice means HTTPS — and your phone cannot reach the Mac's
`localhost` anyway. So put the `koine/` folder on any static host (Netlify drop,
GitHub Pages, Cloudflare Pages, a Vercel static deploy — no configuration
needed, it is plain files), then:

- **iPhone/iPad:** open the URL in Safari → Share → *Add to Home Screen*.
- **Android:** open it in Chrome → menu → *Install app*.

It then launches full-screen with its own icon and works with the plane on.
Verified: with the server stopped, every screen — lessons, drills, reader,
paradigms — still loads from the cache.

## Layout

```
index.html             shell
manifest.webmanifest   PWA manifest
sw.js                  service worker (stale-while-revalidate)
serve.mjs              local static server
css/app.css            design tokens + components (no hard-coded colours in rules)
js/app.js              hash router, tab bar
js/screens.js          every view + the drill/review session engine
js/drills.js           question generators
js/srs.js              spaced repetition
js/store.js            localStorage state
js/ui.js, js/md.js     rendering helpers (Greek auto-detection, paradigm tables)
data/curriculum.js     unit/lesson index
data/units/u0..u7.js   the 45 lessons
data/vocab.js          204 words
data/paradigms.js      56 tables
data/reader.js         parsed passages
data/alphabet.js       letters, diphthongs, breathings
```

Lessons are data, not markup: each is a list of section constructors (`p`, `h`,
`box`, `ex`, `par`, `tbl`, `ul`, `ol`, `wgt`) that the renderer turns into HTML.
Adding a lesson means adding an object to a unit file and listing its id in
`data/curriculum.js`.

## Your data

Settings → *Copy my progress to the clipboard* exports the whole state as JSON;
*Restore from pasted data* reads it back. That is also how you move progress
between devices — nothing is uploaded anywhere.

Texts: SBLGNT, Rahlfs LXX, Lightfoot's Apostolic Fathers.
