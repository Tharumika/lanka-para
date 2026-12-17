# Para

Places in Sri Lanka’s 9 provinces and 25 districts, and whether the vehicle you have can finish the road.

The gazetteer is `gazetteer-25-districts.md`. The product plan is `PROJECT-PLAN.md`. The commit order is `COMMIT-PLAN.md`.

The navigational preview (province and district outlines, pins, and the flow diagrams) is in `site/`. Serve that folder and open the index:

```bash
python3 -m http.server 8766 --directory site
```

The public app is the Next.js site in this folder. A reader needs no account.

```bash
npm install
npm run dev
```

Open a place, for example Meemure, and read the vehicle marks. A vehicle the access note does not mention stays unknown.
