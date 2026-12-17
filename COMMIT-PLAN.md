# Commit plan

Repo: `Tharumika/lanka-para`  
Product name: Para  
Commits are authored as Tharumika, vidun.us@gmail.com. No other contributor is added.

Each commit is one step of the build order in `PROJECT-PLAN.md`. A later step does not start inside an earlier commit.

| # | Commit | What it contains | Status |
| --- | --- | --- | --- |
| 1 | docs: record the gazetteer, the plan, and the map preview | Gazetteer, project plan, this commit plan, and the `site/` map and flow diagrams | Done |
| 2 | feat: publish districts and places for readers with no account | Next.js app. Districts, place pages, the road verdict, and the roads page. No sign-in | Done |
| 2a | build: move styling to shadcn/ui on Tailwind 4, and add Leaflet | UI foundation: shadcn components, theme tokens, map styles | Done |
| 2b | feat: share vehicle verdicts, map helpers and the verdict badge | One place for "can this vehicle finish the road" | Done |
| 3 | feat: make the home page a full-screen map with vehicle filters | Vehicle choice drives pins and list. Provinces and districts. Shareable address | Done |
| 3a | feat: rebuild the place, district and road pages around the verdict | Place page with vehicle tiles and a mini map | Done |
| 4 | feat: switch the basemap to Google Maps | The same map on Google Maps behind a browser key. The app uses Esri gray tiles until then | Next |
| 5 | feat: add verified accounts and saved places | Sign up, email link, sign in, save. Unverified users stay readers | Later |
| 6 | feat: let an admin publish and a super admin appoint editors | Editing routes, role checks on the server, audit row | Later |
| 7 | feat: queue corrections and road reports | Accounts propose. Admins confirm. The live page does not change until then | Later |
| 8 | feat: warn when a trip uses a vehicle that cannot finish the next road | Ordered places and the vehicle check | Later |
| 9 | feat: add Sinhala and Tamil after an editor has checked them | No machine-published translation | Later |

The vehicle filter (the old step 3) shipped inside the map commit, because on the map the filter and the pins are the same decision.

Accounts do not appear before a stranger can open a place and see whether a van can finish the road. That is now true, so step 5 can start.
