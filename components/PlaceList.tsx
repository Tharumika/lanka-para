import Link from "next/link";
import type { Place } from "@/lib/catalog";

export function PlaceList({ places }: { places: Place[] }) {
  if (places.length === 0) {
    return <p>No places in this view yet.</p>;
  }
  return (
    <ul className="divide-y divide-ink/15 border-y border-ink/15">
      {places.map((place) => (
        <li key={place.slug}>
          <Link href={`/places/${place.slug}`} className="block py-3 no-underline">
            <span className="font-serif text-lg text-ink">{place.name}</span>
            <span className="mt-0.5 block text-sm text-ink/75">
              {place.district}, {place.province}
            </span>
            <span className="mt-1 block text-sm">{place.vehicle}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
