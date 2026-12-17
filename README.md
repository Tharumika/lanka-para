# Para

Places in Sri Lanka’s 9 provinces and 25 districts, and whether the vehicle you have can finish the road.

Pick how you are getting there. The map colours every place green (can finish the road), red (turn around) or gray (not marked yet). A reader needs no account.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Try `/?v=van&p=meemure`, which opens Meemure with the van filter on.

## What is in here

| Path | What it is |
| --- | --- |
| `app/` | The Next.js app: the island map, places, districts, roads |
| `components/` | Screens and parts. `components/ui` is shadcn/ui |
| `lib/catalog.ts` | The 57 places, their 13 vehicle marks, provinces and districts |
| `lib/vehicles.ts` | How a vehicle choice becomes a verdict |
| `public/data/` | Province and district outlines (Survey Department of Sri Lanka via OCHA and geoBoundaries, simplified) |
| `gazetteer-25-districts.md` | The research record, district by district |
| `PROJECT-PLAN.md` | Roles, navigation, the road and vehicle model, colour and type |
| `COMMIT-PLAN.md` | The order the work is built in |
| `site/` | The earlier map preview and the flow diagrams |

## Stack

Next.js, React, TypeScript, Tailwind CSS 4, shadcn/ui on Base UI, Lucide icons, Leaflet.

The basemap is Esri’s gray canvas for now. The plan moves it to Google Maps behind a browser key. Pins are preview points for navigation, not surveyed gates. Marks come only from each place’s access note, and anything the note does not say stays unmarked.
