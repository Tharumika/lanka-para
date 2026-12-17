import Link from "next/link";
import { DISTRICT_PROVINCE, PLACES, PROVINCES, districtSlug } from "@/lib/catalog";

export default function MapPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl">Map</h1>
      <p className="mt-3 max-w-prose">
        The outlines you can click, province by province and district by district, are in the preview. This page is the same division as a list, until the Google map is wired into the app.
      </p>
      <p className="mt-3 text-sm">
        Serve the <span className="font-mono">site</span> folder and open <span className="font-mono">map.html</span> for the interactive map. A Google Maps browser key on that page switches the basemap.
      </p>
      <div className="mt-8 grid gap-6">
        {PROVINCES.map((province) => {
          const districts = Object.entries(DISTRICT_PROVINCE).filter(([, name]) => name === province);
          return (
            <section key={province}>
              <h2 className="font-serif text-2xl">{province}</h2>
              <ul className="mt-2">
                {districts.map(([district]) => {
                  const count = PLACES.filter((place) => place.district === district).length;
                  return (
                    <li key={district}>
                      <Link href={`/districts/${districtSlug(district)}`}>{district}</Link>
                      <span className="text-sm text-ink/70"> — {count}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
