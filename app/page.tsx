import Link from "next/link";
import { DISTRICT_PROVINCE, PLACES, PROVINCES, districtSlug } from "@/lib/catalog";

export default function HomePage() {
  return (
    <div className="max-w-3xl">
      <h1 className="font-serif text-4xl font-semibold leading-tight">Places in all 25 districts, and the road that reaches them.</h1>
      <p className="mt-4 max-w-prose">
        Para is a public reading of Sri Lanka’s nine provinces. Open a place and read whether a car, a van, or a boat can finish the last stretch. No account is required.
      </p>
      <p className="mt-4">
        <Link href="/places">Browse the places</Link>
        <span className="px-2 text-ink/40">/</span>
        <Link href="/districts">Browse by district</Link>
      </p>
      <h2 className="mt-10 font-serif text-2xl">Provinces</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {PROVINCES.map((province) => {
          const districts = Object.entries(DISTRICT_PROVINCE).filter(([, name]) => name === province);
          const count = PLACES.filter((place) => place.province === province).length;
          return (
            <li key={province} className="border border-ink/15 bg-sheet p-4">
              <h3 className="font-serif text-xl">{province}</h3>
              <p className="mt-1 text-sm">{count} places on this reading</p>
              <ul className="mt-2 text-sm">
                {districts.map(([district]) => (
                  <li key={district}>
                    <Link href={`/districts/${districtSlug(district)}`}>{district}</Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
