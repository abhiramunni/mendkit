# MendKit — Fix Your Clothes, Make Them Last

**Live:** https://abhiramunni.github.io/mendkit/

That torn shirt is not finished yet. Most clothes die from small, fixable
things — a lost button, a dropped hem, a split seam. MendKit is a friendly
mending workshop in one page: it tells you whether to fix it yourself or pay
a tailor, how long it will take, how much thread to cut, and keeps your mend
basket honest. Everything is stored only on your device.

## What it does

1. **Repair triage** — garment × 7 problems (lost button, fallen hem, tear,
   split seam, stuck zip, hole in knit, loose elastic) × 5 fabrics (cotton,
   linen, denim, knit, silk) → a straight verdict ("Do it yourself" or "Take
   it to a tailor"), the stitch to use, honest time and difficulty, tools, and
   4 plain steps. Silk tears and denim zips are sent to a tailor, on purpose.
2. **Thread, stitches & patches** — seam length + stitch → thread to cut
   (including 15 cm for knots), stitch count and needle size for your fabric.
   Plus patch sizing: hole dimensions + overlap → exact patch to cut and the
   fabric area needed.
3. **Mend basket** — your repair queue with the tailor fee and minutes for
   each job. Mark repairs mended and watch fees saved and minutes invested
   add up. Sample items are marked and removable; copy a text summary.
4. **Tailor-ready measurements** — chest, waist, shoulder, sleeve, inseam and
   neck in inches with instant centimetres, a rough Indian size guide, and a
   copyable note to hand your tailor.
5. **Care-label decoder** — 8 laundry symbols (wash 30°, hand wash, no bleach,
   tumble low, do not tumble, iron medium, dry clean, dry in shade) in plain
   words.
6. **Stitch library** — running, backstitch, blanket, blind hem, ladder and
   whipstitch with diagrams; tap one to load it into the thread calculator.
7. **The ₹300 repair kit** — an 8-item checklist with progress, plus 6
   plain-language guides (threading, colour matching, when to pay a tailor,
   washing less, visible mending).

## Hand-checked examples

- Shirt + lost button + cotton → **Do it yourself, about 10 min, Easy**.
- Fallen hem in denim → 25 × 1.5 = 37.5 → **about 40 min, Tricky**, jeans
  needle (No. 5). A stuck zip in denim, or a tear in silk → **tailor**.
- 20 cm seam in backstitch → 20 × 3 + 15 = **75 cm of thread, about 50
  stitches**. Running stitch: 55 cm, 40 stitches. Blanket stitch: 95 cm,
  33 stitches.
- A 4 × 3 cm hole with 2 cm overlap → cut an **8 × 7 cm patch (56 cm²)**.
- Sample basket: 2 mended (₹80 + ₹150) → **₹230 saved, 35 minutes invested**,
  1 waiting.
- Measurements: chest 38 in = **96.5 cm**, waist 32 in = **81.3 cm**, inseam
  30 in = **76.2 cm** (× 2.54).

All figures are friendly estimates, labelled as such in the app. For silk,
wedding wear and expensive pieces, a good tailor is still money well spent.

## Design

A "pattern-paper workshop" layout — a vertical thread rail for navigation and
dashed-stitch pattern pieces for each section — in a warm editorial palette
(ivory paper, espresso ink, bronze, amber, terracotta) with Fraunces + Inter.
Full-screen cinematic intro with a stitching needle (tap to skip, quick on
return visits), a 3-step guided tour, AI-generated warm-editorial photography
with slow Ken Burns drift, and scroll-reveal animations. No emojis; inline
SVG icons.

## Tech

- One self-contained `index.html` (plus two WebP photos, favicon, 404,
  robots, manifest, licence). No backend, no signup, no tracking.
- State lives in `localStorage` under `mendkit_v1` (basket, kit ticks,
  measurements, intro/tour flags).
- QA: 72/72 headless jsdom assertions (`qa-test.js`), `node --check` clean,
  zero uncaught JS errors.

## Run it locally

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Licence

MIT — see `LICENSE`.
