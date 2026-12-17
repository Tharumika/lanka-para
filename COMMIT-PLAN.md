# Commit plan

Repo: `Tharumika/lanka-para`  
Product name: Para  
Commits are authored as Tharumika, vidun.us@gmail.com. No other contributor is added.

Each commit is one step of the build order in `PROJECT-PLAN.md`. A later step does not start inside an earlier commit.

| # | Commit | What it contains | Status |
| --- | --- | --- | --- |
| 1 | docs: record the gazetteer, the plan, and the map preview | Gazetteer, project plan, this commit plan, and the `site/` map and flow diagrams | This session |
| 2 | feat: publish districts and places for readers with no account | Next.js app. Home, districts, place pages, the road verdict, and the roads page. No sign-in | This session |
| 3 | feat: filter the list by the vehicle the reader has | "I have this vehicle" on the place list, using the thirteen marks | Next |
| 4 | feat: add the Google map of provinces and districts | The interaction already previewed in `site/map.html`, inside the app, behind a browser key | Next |
| 5 | feat: add verified accounts and saved places | Sign up, email link, sign in, save. Unverified users stay readers | Later |
| 6 | feat: let an admin publish and a super admin appoint editors | Editing routes, role checks on the server, audit row | Later |
| 7 | feat: queue corrections and road reports | Accounts propose. Admins confirm. The live page does not change until then | Later |
| 8 | feat: warn when a trip uses a vehicle that cannot finish the next road | Ordered places and the vehicle check | Later |
| 9 | feat: add Sinhala and Tamil after an editor has checked them | No machine-published translation | Later |

Phase 1 is commit 2. The map filter is commit 3 and 4. Accounts do not appear before a stranger can open a place and see whether a van can finish the road.
