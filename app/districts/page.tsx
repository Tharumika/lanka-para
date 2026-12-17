import Link from "next/link";
import { DISTRICT_PROVINCE, PLACES, PROVINCES, districtSlug } from "@/lib/catalog";

export default function DistrictsPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl">Districts</h1>
      <p className="mt-2 max-w-prose text-sm">Nine provinces, twenty-five districts.</p>
      <div className="mt-8 grid gap-8">
        {PROVINCES.map((province) => (
          <section key={province}>
            <h2 className="font-serif text-2xl">{province}</h2>
            <ul className="mt-2">
              {Object.entries(DISTRICT_PROVINCE)
                .filter(([, name]) => name === province)
                .map(([district]) => {
                  const count = PLACES.filter((place) => place.district === district).length;
                  return (
                    <li key={district}>
                      <Link href={`/districts/${districtSlug(district)}`}>{district}</Link>
                      <span className="text-sm text-ink/70"> — {count} {count === 1 ? "place" : "places"}</span>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
