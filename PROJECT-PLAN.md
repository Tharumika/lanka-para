# Para — project plan

Product name: **Para** (පාර). Repo: `lanka-para`. The public site should not call places "hidden". The gazetteer already showed that these places have local names. What people need is the district, the season, and whether their vehicle can finish the road.

The record of places already lives in `gazetteer-25-districts.md`. This file is the plan for the website around that record.

Research for the plan: 18 December 2026.

## What it is

A public website of places in all 9 provinces and all 25 districts. Anyone can read it. An account is only for saving, planning, and sending corrections. Admins maintain the record. A super admin maintains the people who maintain the record.

The feature that makes it different from a travel blog is the road. Every place answers one question in plain language: what can drive, ride, or walk the last stretch, and what should turn around.

## Who it is for

- Someone planning a trip, with a specific vehicle, who wants the truth about the last kilometre.
- Someone who already knows the place and wants to correct a road note.
- An editor keeping the 25 districts accurate.
- One owner who decides who those editors are.

## Four kinds of visitor

Permissions are checked on the server for every write. Hiding a link is not the security. A viewer who types an editing address gets refused.

| | Viewer, no login | Account | Admin | Super admin |
| --- | --- | --- | --- | --- |
| Read published places, districts, map, roads | Yes | Yes | Yes | Yes |
| Search and filter by vehicle | Yes | Yes | Yes | Yes |
| See drafts, queues, or private editor notes | No | No | Yes | Yes |
| Save a place or build a trip | No | Yes, after email is verified | Yes | Yes |
| Submit a correction or a new place | No | Yes, as a draft | Yes | Yes |
| Send a road report ("this stretch was washed out") | No | Yes, queued | Yes | Yes |
| Publish or edit a place | No | No | Yes | Yes |
| Set the vehicle matrix | No | No | Yes | Yes |
| Approve or reject a submission | No | No | Yes | Yes |
| Delete a published place | No | No | No | Yes |
| Create or remove admins | No | No | No | Yes |
| Change provinces, districts, or site settings | No | No | No | Yes |
| Read the full audit log | No | Own actions only | Own edits | Everything |

An unverified signup is still a viewer. Saving and submitting stay locked until the email link is used.

There is no button that turns an account into an admin. The super admin sets that role.

## Validation, step by step

1. **Viewer.** No cookie. The server treats the request as a reader. It returns published places only.
2. **Sign up.** Name, email, password. The new row is an account with status `unverified`. Until the link is opened, the person can still browse and cannot save, submit, or report a road.
3. **Verify.** The link sets status to `verified`. Role is now account.
4. **Sign in.** The session cookie is httpOnly. The role is read from the database on each request. The browser does not get to claim it is an admin.
5. **Account actions.** Save, trip, correction, and road report all require a verified account. Road reports do not overwrite the published vehicle matrix. They wait in a queue.
6. **Admin.** Super admin sets the role. Editing pages check for admin or super admin. An admin cannot change roles, cannot delete a published place, and cannot edit the province list.
7. **Super admin.** A second check, not "admin plus a flag the admin can flip." Delete, people, districts, and settings live here.
8. **Publish rule.** A place cannot be published without a district, a short summary, a season note, and a road. The road must name the last stretch and mark each vehicle as can, local driver only, no, or unknown. Unknown is allowed. Blank is not.
9. **Rate limits.** Search is open. Submissions and road reports are limited per account per day so one person cannot flood the queue.
10. **Audit.** Every publish, role change, and delete stores who did it and when.

## How the site is navigated

Left aligned. The public site reads like a handbook. The map is a tool you open, not a hero behind a slogan.

### Public bar

Shown to everyone, including viewers with no account.

```
Island Ledger     Places    Districts    Map    Roads          Search      Sign in
```

After sign-in the last item becomes the person's name.

```
Island Ledger     Places    Districts    Map    Roads          Search      Nimal
```

The name opens a small menu.

Verified account:

- Saved
- Trips
- My submissions
- Road reports
- Sign out

Admin adds one line to that menu: **Editing**. Super admin uses the same door. Viewers and ordinary accounts never see Editing. The server still refuses the address if they type it.

### Public pages

**Home.** A search box, the nine provinces, and one sentence: pick the vehicle you actually have. No slideshow.

**Places.** A filterable list. Filters: province, district, season, and vehicle. Each row shows the place, the district, and a single verdict for the vehicle the reader chose ("Van can", "Small car should turn around").

**Districts.** Nine provinces. Inside each, its districts. Inside a district, the places from the gazetteer. Shared parks say which gate this district is.

**Map.** List on the left, map on the right. On a phone the list is the page and the map is a layer. Choosing "I have a tuk-tuk" dims places that tuk-tuk cannot finish.

**Roads.** A plain explanation of the thirteen ways of arriving, and how to read the marks. This page exists so the matrix on a place page is not a private code.

**Place.** The page people actually came for.

```
Meemure
Matale · Knuckles

Van can finish the road. A small car should turn around at Hunnasgiriya.

Summary | The road | Vehicles | Season | On the ground | Nearby | Sources
```

- Summary: what the place is, in a few sentences.
- The road: from which town, which road, what the last stretch is like.
- Vehicles: the full matrix.
- Season: when the road and the weather agree.
- On the ground: temples, fees, elephants, ferries, "confirm at the counter".
- Nearby: other places in the same district that share the drive.
- Sources: the gazetteer note and the date an editor last confirmed the road.

**Safety.** One page, linked from the footer and from any place that has a warning. Diyaluma's lip, Ritigala's closed reserve, ferries, and lagoon edges live here as well as on the place.

**Sign in / Create account.** No other fields. Verify-email is its own screen.

### Account pages

These exist only for a verified account. The public bar stays. A second line appears under it: Saved, Trips, Submissions, Road reports.

- **Saved.** Places they marked.
- **Trips.** An ordered list of places, with the vehicle they said they have, and a warning if a later place cannot be reached in that vehicle.
- **Submissions.** Corrections and new places they sent. Status: queued, published, or returned.
- **Road reports.** What they reported, and whether an editor confirmed it.

### Editing

A separate, denser set of pages. Same colours. Reached only from the name menu.

Admin and super admin:

```
Editing          Queue     Places     Roads     Reports
```

- **Queue.** Submissions waiting.
- **Places.** Find a place, edit it, publish or unpublish.
- **Roads.** The vehicle matrix for the place that is open.
- **Reports.** Road reports from accounts. Confirming one updates the published note and records who confirmed it.

Super admin also sees:

```
People     Audit     Settings
```

- **People.** Find an account. Set viewer-level account, admin, or disabled. Cannot demote the last super admin.
- **Audit.** Role changes, publishes, deletes.
- **Settings.** The 9 provinces and 25 districts. Renaming a district is a super-admin act because every place hangs off it.

### Footer, on every public page

Safety, Sources, About. Language can wait. English first. Sinhala and Tamil are a later phase, not a link that goes nowhere.

## The road and the vehicle

Each place has one or more approaches. The approach that decides the verdict is the **last stretch**, not the highway that got you to the district.

An approach stores:

- From which town
- Road names, when they exist (A4, B road, estate road, no name)
- Distance and a rough time
- Surface of the last stretch: sealed, broken sealed, gravel, estate track, sand, rock, footpath, water
- Width: two lanes, one lane, one track
- Gradient: mild, steep, switchbacks
- Rain: still open, slippery, or closes
- A date and a name for who last confirmed it

Thirteen ways of arriving, always in this order, so every place page can be compared with every other:

1. On foot
2. Bicycle
3. Motorbike
4. Tuk-tuk
5. Small car (low cars such as an Alto or WagonR)
6. Car
7. Van
8. High-clearance vehicle
9. Four-wheel drive
10. Bus
11. Train, when the useful stop is a station and a walk
12. Boat
13. Ferry

Each cell is one of four marks:

- **Can.** That vehicle can finish the stretch in the current season note.
- **Local driver.** Possible with someone who drives that road for a living. Not a promise for a visitor in a hired car.
- **No.** Turn around. The page says where.
- **Unknown.** An editor has not confirmed it. The page says unknown, rather than guessing.

Examples already in the gazetteer, so the matrix has something true to hold:

- Meemure: van or four-wheel drive on the last stretch from Hunnasgiriya. A small car, no. Tuk-tuk only with a local driver.
- Delft: the road from Jaffna is a normal drive, then a ferry. On the island, hire whatever is actually at the jetty.
- Diyaluma upper pools: the road to the bottom is a normal drive. The lip is on foot, and the page carries the warning that people have died there.
- Galle Fort: any vehicle to the gate, then on foot inside the walls.

A reader who sets "I have a tuk-tuk" on the map sees three kinds of place: can, local driver, and no. Unknown stays visible and is labelled unknown.

## Place record

Minimum fields, matching the gazetteer:

- Name, district, province
- Summary
- Season
- On-the-ground note (temple rules, elephants, fees, ferry)
- One or more approaches, each with the vehicle matrix
- Sources and the date last confirmed
- Status: draft or published

Optional later: photos, a map point. Precise pins stay optional. The gazetteer already refuses pins for hermitages and village tanks where a crowd would do harm. The editor can publish a place with a town and a road and no pin.

## Build order

The gazetteer is phase 0. It is already written.

1. **Public reading.** Home, districts, place pages, and the road matrix, filled from the gazetteer. No accounts. Viewers can use the whole public site.
2. **Vehicle filter.** "I have this vehicle" on the list and the map. Map can start as a simple district map if a full map is slow to do well.
3. **Accounts.** Sign up, email verify, sign in, save a place.
4. **Editing.** Admin edits and publishes. Super admin manages people. Audit starts here.
5. **Queue.** Corrections, new places, and road reports from verified accounts.
6. **Trips.** An ordered list that warns when the chosen vehicle cannot do the next place.
7. **Sinhala and Tamil.** After the English record is stable. Translation without editors who read those languages would invent errors.

Do not build trips, uploads, or a second language before a stranger can open a place and see whether a van can get there.

## Colour

Taken from the districts, and used with a job. Not a resort brochure, and not a dark dashboard with one bright accent.

The page is the colour of highland mist in the morning, slightly green, not warm cream. Text is the colour of wet-zone canopy. Actions and links are lagoon water. "This vehicle can pass" is leaf. "Turn around" is the red earth at Ussangoda, and that red is never used for decoration. Palmyra gold is only the mark for "local driver", and it is never small text on the mist background. Gold sits as a chip with canopy-coloured text on it.

| Name | Hex | Used for |
| --- | --- | --- |
| Ink canopy | `#1A2E26` | Text, the top bar, headings |
| Mist | `#E6EEE8` | Page background |
| Sheet | `#F7F8F6` | Pages, inputs, the open place |
| Lagoon | `#1E5463` | Links, the selected filter, the main button |
| Leaf | `#2F6A4C` | "Can" |
| Red earth | `#9C3B28` | "No", destructive actions, the few real warnings |
| Palmyra | `#C6A15A` | "Local driver" chip only |

Lagoon on mist is the link colour. Check it against the sheet in the browser before launch. If a small lagoon link fails contrast, darken the link toward `#163F4A` rather than lightening the page.

Red earth is for short warnings and for the "No" mark. Long warning paragraphs stay ink on a pale wash (`#F6E8E4`), so a paragraph of safety text is not a block of brick-red type.

White is `#FBFCFB`, used inside the sheet for inputs. Borders are ink at low strength, about 12% opacity. No drop shadows. No gradients.

## Type

Two families.

- **Source Serif 4** for the place name, the district name, and the short summary. The site is a ledger. The name of the place should look like a name in a book.
- **Atkinson Hyperlegible** for navigation, filters, the vehicle matrix, and every note about a road. People will read this on a phone in a moving van.

Left aligned. Line length of the summary stays under about 80 characters. The vehicle matrix is a table and can run wider. Buttons say what they do: "Publish place", "Save place", "Send road report". The same words come back in the confirmation.

## Layout

Desktop, place page:

```
[ bar: Island Ledger    Places  Districts  Map  Roads        Search   Sign in ]

Meemure
Matale · Knuckles
Van can. Small car, no.

Summary   The road   Vehicles   Season   On the ground   Nearby   Sources

The last stretch from Hunnasgiriya is narrow.
............................................
[ vehicle table ]
```

Desktop, map:

```
[ filters: province, district, vehicle, season ]
[ list of places ]          [ map ]
```

Phone: the bar collapses to Ledger, Search, and Menu. Menu holds Places, Districts, Map, Roads, and Sign in. The vehicle table stacks to one vehicle per row, not a tiny 13-column grid.

Editing is the same bar colour and the same type, with the word Editing at the left so nobody thinks they are on the public page.

## How it is built

One web app. The public pages are rendered on the server, so a viewer with no account, and a phone on a weak signal, still gets the place and the vehicle line without waiting on a client bundle. Accounts, the queue, and the map are added inside the same app. Roles are a column in the database, checked on the server before any write.

```
app/
  (public)/          home, places, districts, map, roads, safety, sign-in
  (account)/         saved, trips, submissions, road reports
  (editing)/         queue, place editor, roads, reports
  (editing)/people   super admin only
  (editing)/audit
  (editing)/settings
components/
  ui/                shadcn, themed to the palette
  ledger/            place header, vehicle matrix, district list
lib/
  auth.ts            session and role
  permissions.ts     viewer, account, admin, super admin
  validators/        Zod schemas shared by the form and the server
  db/                Drizzle schema
```

The publish rule from the validation section is a Zod schema, and the server runs that schema again. The form is not the security. A viewer who posts to the publish action is refused before the schema runs.

Tables, in one Postgres database:

- `users` — email, name, role, verified or not
- `places` — district, summary, season, status draft or published
- `approaches` — town, road name, surface, width, gradient, rain, last confirmed
- `vehicle_marks` — one row per vehicle per approach: can, local driver, no, unknown
- `saves`, `trips`, `trip_stops`
- `submissions`, `road_reports`
- `audit_log`

Search in the first build is Postgres full text on the name, the district, and the summary. Two hundred places do not need a separate search service.

## Libraries

Each library is here because a screen needs it. The palette stays ours. A kit that brings its own Material or Ant look is the wrong trade for a handbook.

| Job | Library | Why this one |
| --- | --- | --- |
| App | Next.js (App Router), React, TypeScript | Server-rendered place pages, route groups for public / account / editing |
| Styling | Tailwind CSS | The seven colours become tokens. No second theme fighting the ledger |
| Type | `next/font` — Source Serif 4 and Atkinson Hyperlegible | Place names in the serif, roads and tables in the hyperlegible sans |
| Interface parts | shadcn/ui on Radix | We copy the components in and restyle them. Buttons, sheets, menus, tabs, badges, dialogs, and forms share one accessible base |
| Icons | Lucide | Only for search, menu, and a warning. The vehicle verdict stays a word and a colour, not an icon puzzle |
| Wide tables | TanStack Table, drawn with the shadcn table | The editing queue and the desktop vehicle matrix. Headless, so it takes the mist and ink colours |
| Forms | React Hook Form and Zod | One schema for the editor form and the server. Publish fails if a vehicle mark is blank |
| Notices | Sonner | "Saved", "Published", and "Report sent" use the same words as the button |
| Map | Google Maps JavaScript API | The navigational map. Province polygons, district polygons, and pins. The place page still reads if the map has not loaded |
| Map preview | `site/map.html` | The same interaction, openable now. A browser key switches the basemap to Google Maps. Without a key the pins and boundaries still draw |
| Data | Postgres and Drizzle | The vehicle matrix is ordinary rows. The SQL stays readable |
| Sign-in | Better Auth | Email, password, verify link, session in our database, role on the user row. The sign-in screens are our shadcn forms, not a vendor's widget |
| Class names | `clsx` and `tailwind-merge` | The `cn` helper shadcn already uses |

shadcn pieces, and the screen that uses them:

- Navigation menu and sheet: the public bar, and the phone menu
- Command: jump to a place from search
- Select and toggle group: province, district, and "I have this vehicle"
- Badge: Can, Local driver, No, Unknown
- Tabs: Summary through Sources on the place page
- Table: the vehicle matrix. On a phone it becomes one vehicle per row, still the same data
- Dropdown menu: the name menu
- Form, input, label: sign-in, the place editor, a road report
- Alert dialog: delete a published place. Rendered only for a super admin, and the server checks again
- Sidebar: the Editing bar
- Sonner toaster: one mount in the root layout

Tailwind tokens, mapped once:

- `--background` mist `#E6EEE8`
- `--foreground` ink `#1A2E26`
- `--card` sheet `#F7F8F6`
- `--primary` lagoon `#1E5463`
- `--primary-foreground` sheet
- `--destructive` red earth `#9C3B28`
- Leaf and palmyra are badge variants, not the default button

Left out of the first build on purpose:

- Material UI, Ant Design, and Chakra. Their default look would own the page, and restyling them costs more than starting from shadcn.
- Clerk and Auth.js widgets. The session can live in Postgres beside the role. A hosted login screen would be a second visual system.
- Algolia or Meilisearch. Postgres is enough until the record is far larger than the gazetteer.
- Redux. The vehicle filter is a query string. The editor form is React Hook Form. Nothing else needs a global store.

## Navigational map

The map is part of the product, and a working preview of it is already built.

Open [site/index.html](site/index.html), then [site/map.html](site/map.html). Serve the `site` folder rather than double-clicking the file, so the browser can read the boundary files.

What the preview does:

- Draws the **9 provinces** or the **25 districts**. One control switches the outlines. Clicking a shape does the same thing as the menus.
- Choosing a province fits the map to it and limits the district menu to that province.
- Choosing a district fits the map to that district and hides pins outside it.
- Pins the major place in every district: the fort, the temple, the park gate, or the town a reader would actually aim at. Meemure, Delft, Diyaluma, and Gal Oya are included because the road is the point.
- Search matches the name, the district, the province, and the short line.
- A vehicle filter groups those pins: on foot, car or van, jeep or four-wheel drive, boat or ferry. The product later uses all thirteen vehicles. This preview uses four groups so the page stays readable.
- A pin opens a card with the district, the province, and the verdict.

The basemap in the product is the **Google Maps JavaScript API**. On the preview, paste a browser key (Maps JavaScript API enabled, restricted to the site) and choose Use Google Maps. The page reloads and draws the same outlines and pins on Google Maps. The key stays in that browser. It is not written into the project.

Until a key exists, the same outlines and pins draw on a plain basemap, so the navigation can be reviewed before Google billing is turned on. If Google Maps fails to load, the place page in the product still reads. The map is not the only copy of the facts.

Boundary files are in `site/data/`. They are simplified shapes from the Survey Department of Sri Lanka, packaged by OCHA and geoBoundaries (CC BY 3.0 IGO). They are for navigation, not a legal cadastral map. Pins are preview coordinates. An editor confirms a point before it is official, and places that should not attract a crowd can stay on the list with no pin.

Kataragama is pinned in Monaragala. Kelaniya is pinned in Colombo. Sinharaja is pinned at the Kudawa gate in Ratnapura. Yala is pinned at the Tissamaharama side in Hambantota.

## Navigational flow diagrams

The flows are drawn as SVG images and explained on one HTML page.

Open [site/flows.html](site/flows.html). Each diagram is an SVG and a PNG:

| Diagram | Image | What it walks through |
| --- | --- | --- |
| Public navigation | `site/images/01-public-navigation.png` | Home, Places, Districts, Map, Roads, the place page, Safety, and the name menu |
| Roles and validation | `site/images/02-roles-and-validation.png` | Viewer, unverified signup, email link, account, admin, super admin, and the order of server checks |
| Publishing a road | `site/images/03-publish-and-roads.png` | A report enters the queue, an admin publishes or returns it, and the four vehicle marks |
| Using the map | `site/images/04-map-navigation.png` | Province, district, pin, search, vehicle filter, and the Google Maps key |
| Build order | `site/images/05-build-order.png` | Gazetteer through Sinhala and Tamil, and which libraries belong to which step |
| Screen to library | `site/images/06-screen-libraries.png` | Which library draws the bar, the badges, the matrix, the map, and the session |

The same drawings are SVG files in `site/diagrams/`, which is what the HTML page shows.

`site/build_diagrams.py` redraws the SVGs if the wording changes. Run it from the `site` folder.

## What the first build refuses

- A "hidden gems" label.
- Guessing a vehicle mark when the editor does not know.
- Letting an account publish directly.
- Letting an admin appoint another admin.
- A pin for every place.
- Ticket prices copied as if they were stable. The page says to pay what the counter asks.
- Sinhala or Tamil text produced by machine and published as if an editor had checked it.

## Where the facts come from

`gazetteer-25-districts.md` is the seed. Editors correct it in the site after phase 4. Until an editor confirms a road, the vehicle mark stays **unknown** even if the gazetteer describes the road in prose. Prose is the clue. The matrix is the claim.
