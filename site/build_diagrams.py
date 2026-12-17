#!/usr/bin/env python3
"""Draw the Island Ledger flow diagrams as SVG."""
from pathlib import Path

OUT = Path(__file__).resolve().parent / "diagrams"
OUT.mkdir(exist_ok=True)

INK = "#1A2E26"
MIST = "#E6EEE8"
SHEET = "#F7F8F6"
LAGOON = "#1E5463"
LEAF = "#2F6A4C"
EARTH = "#9C3B28"
PALMYRA = "#C6A15A"
WASH = "#F6E8E4"


def esc(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


class Diagram:
    def __init__(self, width, height, title, subtitle):
        self.w = width
        self.h = height
        self.title = title
        self.subtitle = subtitle
        self.parts = []

    def box(self, x, y, w, h, title, lines, kind="sheet"):
        fill = {"sheet": SHEET, "lagoon": "#E5EEF0", "leaf": "#E5F0EA", "earth": WASH, "gold": "#F6F0DE"}[kind]
        stroke = {"sheet": INK, "lagoon": LAGOON, "leaf": LEAF, "earth": EARTH, "gold": "#8A6230"}[kind]
        self.parts.append(
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>'
        )
        self.parts.append(
            f'<text x="{x+14}" y="{y+22}" font-family="Source Serif 4, Georgia, serif" font-size="15" font-weight="650" fill="{INK}">{esc(title)}</text>'
        )
        for i, line in enumerate(lines):
            self.parts.append(
                f'<text x="{x+14}" y="{y+42+i*16}" font-family="Atkinson Hyperlegible, sans-serif" font-size="12.5" fill="{INK}">{esc(line)}</text>'
            )

    def diamond(self, cx, cy, rw, rh, label):
        points = f"{cx},{cy-rh} {cx+rw},{cy} {cx},{cy+rh} {cx-rw},{cy}"
        self.parts.append(
            f'<polygon points="{points}" fill="{SHEET}" stroke="{LAGOON}" stroke-width="1.4"/>'
        )
        words = label.split("\n")
        start = cy - (len(words) - 1) * 7
        for i, word in enumerate(words):
            self.parts.append(
                f'<text x="{cx}" y="{start+i*15}" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="12" fill="{INK}">{esc(word)}</text>'
            )

    def arrow(self, x1, y1, x2, y2, label=None):
        self.parts.append(
            f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{LAGOON}" stroke-width="1.5" marker-end="url(#arrow)"/>'
        )
        if label:
            mx, my = (x1 + x2) / 2, (y1 + y2) / 2
            self.parts.append(
                f'<text x="{mx+6}" y="{my-4}" font-family="Atkinson Hyperlegible, sans-serif" font-size="11" fill="{LAGOON}">{esc(label)}</text>'
            )

    def label(self, x, y, text, size=12, fill=INK):
        self.parts.append(
            f'<text x="{x}" y="{y}" font-family="Atkinson Hyperlegible, sans-serif" font-size="{size}" fill="{fill}">{esc(text)}</text>'
        )

    def save(self, name):
        body = "\n".join(self.parts)
        svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="{LAGOON}"/>
    </marker>
  </defs>
  <rect width="100%" height="100%" fill="{MIST}"/>
  <text x="28" y="36" font-family="Source Serif 4, Georgia, serif" font-size="22" font-weight="650" fill="{INK}">{esc(self.title)}</text>
  <text x="28" y="56" font-family="Atkinson Hyperlegible, sans-serif" font-size="13" fill="{INK}">{esc(self.subtitle)}</text>
  {body}
</svg>
'''
        (OUT / name).write_text(svg)


def public_nav():
    d = Diagram(1280, 920, "1. Public navigation", "What a viewer can do with no account. Every arrow is a click in the top bar or on the place page.")
    d.box(40, 90, 240, 78, "Open Island Ledger", ["No cookie. Role is viewer.", "Published places only."])
    d.box(360, 90, 220, 92, "Home", ["Search.", "Nine provinces.", "Set the vehicle you have."])
    d.box(660, 80, 250, 70, "Places", ["List filtered by province,", "district, season, and vehicle."])
    d.box(660, 180, 250, 70, "Districts", ["Province, then district,", "then the places in it."])
    d.box(660, 280, 250, 78, "Map", ["Province or district outlines.", "Pins. Same vehicle filter."])
    d.box(660, 390, 250, 64, "Roads", ["What the thirteen marks mean.", "Can, local driver, no, unknown."])
    d.box(980, 200, 260, 120, "Place page", ["Name, district, one verdict.", "Summary, the road, vehicles,", "season, on the ground,", "nearby, sources."])
    d.box(980, 360, 260, 78, "Safety", ["Linked from the footer and", "from any place with a warning."])
    d.box(360, 250, 220, 92, "Name menu", ["Only after sign-in.", "Saved, trips, submissions,", "road reports, sign out."])
    d.box(360, 380, 220, 78, "Editing", ["Hidden unless the role is", "admin or super admin.", "Typing the address still fails."], "earth")
    d.arrow(280, 128, 360, 128)
    d.arrow(580, 120, 660, 115)
    d.arrow(580, 150, 660, 210, "Districts")
    d.arrow(580, 170, 660, 310, "Map")
    d.arrow(910, 115, 980, 230)
    d.arrow(910, 215, 980, 250)
    d.arrow(910, 320, 980, 270)
    d.arrow(1110, 320, 1110, 360)
    d.arrow(470, 182, 470, 250)
    d.arrow(470, 342, 470, 380)
    d.label(40, 520, "Place page, in order. The reader can stop at the verdict line. The rest is there when they need the road.")
    steps = [
        (40, "Summary", "What the place is."),
        (250, "The road", "Town, road name, last stretch."),
        (470, "Vehicles", "Thirteen rows, four marks."),
        (690, "Season", "When the road and weather agree."),
        (910, "On the ground", "Temples, fees, elephants, ferries."),
    ]
    for x, title, line in steps:
        d.box(x, 550, 190, 72, title, [line])
    d.arrow(230, 586, 250, 586)
    d.arrow(440, 586, 470, 586)
    d.arrow(660, 586, 690, 586)
    d.arrow(880, 586, 910, 586)
    d.box(40, 670, 560, 110, "Nearby and sources", [
        "Nearby lists other places in the same district that share the drive.",
        "Sources name the gazetteer note and the date an editor last confirmed the road.",
        "A pin is optional. Hermitages and village tanks can be published with a town and a road and no pin.",
    ])
    d.box(640, 670, 590, 110, "Phone bar", [
        "The bar collapses to Ledger, Search, and Menu.",
        "Menu holds Places, Districts, Map, Roads, and Sign in.",
        "The vehicle table becomes one vehicle per row. It does not shrink into thirteen unreadable columns.",
    ], "lagoon")
    d.label(40, 830, "Footer on every public page: Safety, Sources, About. Sinhala and Tamil are not linked until editors have written them.")
    d.label(40, 860, "A viewer who is not signed in never sees Saved, Trips, or Editing. The server returns published records only.")
    d.save("01-public-navigation.svg")


def roles():
    d = Diagram(1280, 980, "2. Who you are, and how that is checked", "Four roles. The browser does not get to claim a role. The database does.")
    d.box(40, 90, 220, 90, "1. Viewer", ["No cookie.", "Read published places,", "map, and roads."])
    d.box(320, 90, 250, 100, "2. Sign up", ["Name, email, password.", "Row is created as unverified.", "Still a viewer until the link."], "gold")
    d.box(630, 90, 260, 100, "3. Email link", ["Status becomes verified.", "Role is now account.", "Save and submit unlock."], "leaf")
    d.box(960, 90, 280, 100, "4. Sign in", ["httpOnly session cookie.", "Every request reads the role", "from the users table."], "lagoon")
    d.arrow(260, 135, 320, 135)
    d.arrow(570, 140, 630, 140)
    d.arrow(890, 140, 960, 140)
    d.diamond(470, 280, 120, 48, "Email link\nopened?")
    d.arrow(445, 190, 445, 232)
    d.box(40, 250, 200, 70, "Not yet", ["Banner: verify email.", "Save and submit stay locked."], "earth")
    d.arrow(350, 280, 240, 280, "No")
    d.arrow(590, 280, 760, 190, "Yes")
    d.box(40, 400, 280, 150, "Account, verified", [
        "Save a place.",
        "Build a trip.",
        "Submit a correction as a draft.",
        "Send a road report.",
        "Read only their own audit rows.",
    ], "leaf")
    d.box(360, 400, 280, 150, "Admin", [
        "Appointed by a super admin.",
        "There is no upgrade button.",
        "Edit and publish places.",
        "Set the vehicle matrix.",
        "Confirm road reports.",
    ], "lagoon")
    d.box(680, 400, 280, 168, "Super admin", [
        "Delete a published place.",
        "Create or disable admins.",
        "Cannot remove the last super admin.",
        "Change provinces and districts.",
        "Read the full audit log.",
        "Change site settings.",
    ], "earth")
    d.box(1000, 400, 240, 120, "Disabled account", [
        "Sign-in fails.",
        "Old sessions are refused",
        "on the next request.",
    ])
    d.arrow(180, 400, 180, 360)
    d.label(40, 370, "Verified account")
    d.arrow(320, 470, 360, 470, "Super admin sets role")
    d.arrow(640, 470, 680, 470)
    d.box(40, 640, 560, 140, "What the server checks, in this order", [
        "1. No cookie: treat the request as a viewer.",
        "2. Cookie present: load the user. If unverified, refuse writes.",
        "3. If the action publishes or edits: require admin or super admin.",
        "4. If the action deletes a published place, appoints an admin, or edits districts: require super admin.",
        "5. Then run the Zod schema. A blank vehicle mark fails here, after the role check.",
    ], "lagoon")
    d.box(640, 640, 600, 140, "What never happens", [
        "An account does not publish directly. A correction waits in the queue.",
        "An admin does not create another admin.",
        "A road report does not overwrite the live matrix. An editor confirms it.",
        "Hiding the Editing link is not the security. The address is checked again.",
        "An unverified signup is not an account for the purpose of saving.",
    ], "earth")
    d.label(40, 830, "Rate limits sit on search abuse and on submissions. One account cannot fill the queue in an afternoon.")
    d.label(40, 860, "Audit stores who published, who changed a role, and who deleted, and when. Admins see their own edits. The super admin sees all of them.")
    d.label(40, 920, "Sign-out clears the session. The next request is a viewer again, even if the person still knows the editing address.")
    d.save("02-roles-and-validation.svg")


def publish():
    d = Diagram(1280, 900, "3. From a road report to a published place", "Accounts propose. Admins publish. The matrix is the claim. The gazetteer prose is only the clue.")
    d.box(40, 100, 240, 100, "Verified account", ["Opens a place.", "Sends a correction, or", "a road report: washed out,", "ferry moved, gate closed."])
    d.box(340, 100, 230, 100, "Queue", ["Status: queued.", "Does not change the", "public page yet.", "Limited per account per day."], "gold")
    d.box(630, 100, 250, 100, "Admin opens the queue", ["Reads the report beside", "the current matrix.", "Can return it, or edit", "the place and the road."], "lagoon")
    d.arrow(280, 150, 340, 150)
    d.arrow(570, 150, 630, 150)
    d.diamond(760, 300, 130, 52, "District, summary,\nseason, every vehicle\nmarked?")
    d.arrow(755, 200, 755, 248)
    d.box(40, 250, 280, 110, "Returned", ["The account sees the reason.", "The public page is unchanged.", "They can send it again."], "earth")
    d.arrow(630, 300, 320, 300, "No, or rejected")
    d.box(960, 250, 280, 120, "Publish", ["Status becomes published.", "An audit row is written:", "who, when, which place.", "The place page updates."], "leaf")
    d.arrow(890, 300, 960, 300, "Yes")
    d.box(40, 450, 400, 150, "Vehicle marks, the only four", [
        "Can. That vehicle finishes the last stretch.",
        "Local driver. Possible with someone who drives it for a living.",
        "No. Turn around. The page says where.",
        "Unknown. An editor has not confirmed it. The site does not guess.",
        "Blank is not a fifth mark. Publish is refused.",
    ])
    d.box(480, 450, 360, 150, "Last stretch, not the highway", [
        "The approach stores the town, the road name,",
        "surface, width, gradient, and what rain does.",
        "Meemure: van or four-wheel drive from Hunnasgiriya.",
        "A small car is No.",
        "Delft: a normal drive, then a ferry.",
    ], "lagoon")
    d.box(880, 450, 360, 150, "Super admin only", [
        "Delete uses an alert dialog.",
        "The server checks the role again.",
        "Unpublish is not delete. Unpublish",
        "hides the place and keeps the row.",
        "District names are edited here, because",
        "every place hangs off them.",
    ], "earth")
    d.label(40, 660, "Until an editor confirms a road, the matrix stays Unknown even when the gazetteer already describes the drive in prose.")
    d.box(40, 690, 1200, 120, "Editor screen, in the Editing bar", [
        "Queue, Places, Roads, Reports are for every admin.",
        "People, Audit, and Settings appear only for a super admin.",
        "Confirming a road report writes the new mark, records who confirmed it, and clears that report from the queue.",
        "The public bar stays the public bar. The word Editing at the left is how an editor knows they are not on the public page.",
    ], "lagoon")
    d.save("03-publish-and-roads.svg")


def map_flow():
    d = Diagram(1280, 980, "4. Using the navigational map", "The page you can open now. Provinces and districts are shapes. Places are pins. Google Maps is the basemap once a browser key is saved.")
    d.box(40, 100, 280, 110, "Open map.html", [
        "Loads 9 province shapes and",
        "25 district shapes.",
        "Pins the major place in every district.",
        "Starts on the province view.",
    ])
    d.box(380, 90, 260, 90, "Provinces", ["Nine coloured outlines.", "Click a province to choose it.", "The list of pins narrows."], "lagoon")
    d.box(700, 90, 260, 100, "Districts", ["Switch the boundary control,", "or click a province.", "Twenty-five outlines, coloured", "by the province they belong to."], "leaf")
    d.box(1020, 90, 220, 100, "One district", ["Click the shape, or", "pick it in the menu.", "The map fits that district.", "Pins outside it hide."])
    d.arrow(320, 150, 380, 140)
    d.arrow(640, 140, 700, 140)
    d.arrow(960, 145, 1020, 145)
    d.box(40, 280, 300, 130, "Search and vehicle", [
        "Search matches name, district,",
        "province, and the short line.",
        "Vehicle filter groups pins:",
        "on foot, car or van, jeep or",
        "four-wheel drive, boat or ferry.",
    ], "gold")
    d.box(380, 280, 300, 130, "Pin", [
        "Click a dot or a row.",
        "The card names the district,",
        "the province, and the verdict.",
        "The map moves to that pin.",
        "Preview coordinates, not a survey.",
    ])
    d.box(720, 280, 520, 130, "Google Maps switch", [
        "Paste a browser key restricted to this site.",
        "Maps JavaScript API must be enabled on that key.",
        "The page reloads with engine=google.",
        "The same shapes and pins are drawn on Google Maps.",
        "Without a key, a plain basemap is used so the page still opens.",
        "The key is stored in this browser only. It is not written into the repo.",
    ], "lagoon")
    d.arrow(190, 210, 190, 280)
    d.arrow(340, 340, 380, 340)
    d.arrow(680, 340, 720, 340)
    d.box(40, 470, 600, 160, "What dividing means", [
        "All provinces: the nine shapes, every major pin.",
        "One province: the map fits it, and the district menu lists only its districts.",
        "Districts on: the twenty-five shapes replace the nine. Colour still shows the province.",
        "One district: one shape, and only the pins inside that district.",
        "Clicking a shape does the same thing as the menus, so the map and the list stay together.",
        "Shared places are pinned at the usual gate. Kataragama is in Monaragala. Kelaniya is in Colombo.",
    ])
    d.box(680, 470, 560, 160, "What this preview is not", [
        "It is not the full gazetteer. The file of 240 places is still the record.",
        "It does not publish edits. There is no account on this page.",
        "A pin can be a few hundred metres off. Editors confirm it later.",
        "Hermitages that should not have a crowd do not get a precise approach pin.",
        "Boundaries are simplified shapes from the Survey Department, via OCHA",
        "and geoBoundaries. They are for navigation, not a legal cadastral map.",
    ], "earth")
    d.box(40, 680, 1200, 150, "How this becomes the product map", [
        "Phase 2 of the build uses this same interaction inside the Next.js app.",
        "The basemap in the product is Google Maps JavaScript API, as on this page when a key is present.",
        "Pins come from the places table, and only where an editor saved a point. Unknown roads stay on the list with no pin.",
        "The vehicle filter in the product is the full thirteen, not the four groups used on this preview.",
        "Choosing a pin opens the place page: summary, road, vehicles, season, on the ground, nearby, sources.",
        "If Google Maps fails to load, the place page still reads. The map is a tool, not the only copy of the facts.",
    ], "leaf")
    d.label(40, 870, "Credit the boundary file on the map: Survey Department of Sri Lanka, packaged by OCHA, simplified by geoBoundaries. Licence CC BY 3.0 IGO.")
    d.label(40, 910, "Open this diagram beside map.html. Use Provinces, then click Central, then choose Matale, then click Meemure. That is the whole interaction.")
    d.save("04-map-navigation.svg")


def build():
    d = Diagram(1280, 860, "5. Build order", "The gazetteer is already written. Do not start with trips, uploads, or a second language.")
    items = [
        ("0. Gazetteer", "gazetteer-25-districts.md. Seed facts. Not yet a matrix.", "sheet"),
        ("1. Public reading", "Home, districts, place pages, road matrix. No account.", "leaf"),
        ("2. Vehicle filter", "I have this vehicle, on the list and on the map.", "leaf"),
        ("3. Accounts", "Sign up, email link, sign in, save a place.", "lagoon"),
        ("4. Editing", "Admin publishes. Super admin appoints admins. Audit starts.", "lagoon"),
        ("5. Queue", "Corrections and road reports from verified accounts.", "gold"),
        ("6. Trips", "Ordered places. Warn if the vehicle cannot do the next one.", "gold"),
        ("7. Sinhala and Tamil", "Only after an editor who reads that language has checked it.", "earth"),
    ]
    y = 90
    for i, (title, line, kind) in enumerate(items):
        d.box(80, y, 720, 64, title, [line], kind)
        if i < len(items) - 1:
            d.arrow(440, y + 64, 440, y + 84)
        y += 84
    d.box(860, 90, 380, 200, "Libraries for step 1", [
        "Next.js, React, TypeScript.",
        "Tailwind, with the seven colours.",
        "shadcn/ui for the bar, tabs, badges.",
        "Zod for the publish rule, even",
        "before the editor screen exists.",
        "Postgres and Drizzle for places,",
        "approaches, and vehicle marks.",
    ], "lagoon")
    d.box(860, 320, 380, 180, "Libraries for the map", [
        "Google Maps JavaScript API.",
        "A browser key, restricted.",
        "The preview page is site/map.html.",
        "Plain basemap until the key exists.",
        "Province and district GeoJSON",
        "already sit in site/data.",
    ], "leaf")
    d.box(860, 530, 380, 180, "Do not add yet", [
        "Material UI or Ant Design.",
        "Clerk, or a second login screen.",
        "Algolia. Postgres search is enough.",
        "Redux. The filter is a query string.",
        "Machine-translated Sinhala or Tamil",
        "published as if an editor wrote it.",
    ], "earth")
    d.save("05-build-order.svg")


def screen_map():
    d = Diagram(1280, 780, "6. Which library draws which screen", "shadcn supplies the parts. The palette stays the ledger. Google draws the map and nothing else.")
    rows = [
        ("Public bar and phone menu", "shadcn navigation menu and sheet"),
        ("Search jump", "shadcn command"),
        ("Province, district, vehicle", "shadcn select and toggle group"),
        ("Can, local driver, no, unknown", "shadcn badge, four variants"),
        ("Place sections", "shadcn tabs"),
        ("Vehicle matrix", "shadcn table. TanStack Table in Editing"),
        ("Name menu", "shadcn dropdown menu"),
        ("Sign-in and the place editor", "shadcn form, React Hook Form, Zod"),
        ("Delete a published place", "shadcn alert dialog, super admin only"),
        ("Saved, Published, Report sent", "Sonner"),
        ("The map", "Google Maps JavaScript API"),
        ("Session and role", "Better Auth, role column in Postgres"),
    ]
    y = 90
    for title, lib in rows:
        d.box(40, y, 520, 46, title, [], "sheet")
        d.box(640, y, 600, 46, lib, [], "lagoon")
        d.arrow(560, y + 23, 640, y + 23)
        y += 54
    d.save("06-screen-libraries.svg")


if __name__ == "__main__":
    public_nav()
    roles()
    publish()
    map_flow()
    build()
    screen_map()
    print("wrote", len(list(OUT.glob('*.svg'))), "svgs")
