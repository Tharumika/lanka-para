import Link from "next/link";
import { notFound } from "next/navigation";
import { VehicleMatrix } from "@/components/VehicleMatrix";
import { PLACES, districtSlug, placeBySlug, placesInDistrict } from "@/lib/catalog";

export function generateStaticParams() {
  return PLACES.map((place) => ({ slug: place.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const place = placeBySlug(slug);
    return { title: place ? `${place.name} — Para` : "Place — Para" };
  });
}

export default async function PlacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = placeBySlug(slug);
  if (!place) notFound();
  const nearby = placesInDistrict(place.district).filter((item) => item.slug !== place.slug);

  return (
    <article className="max-w-3xl">
      <p className="text-sm">
        <Link href={`/districts/${districtSlug(place.district)}`}>{place.district}</Link>
        <span className="px-2 text-ink/40">/</span>
        {place.province}
      </p>
      <h1 className="mt-2 font-serif text-4xl">{place.name}</h1>
      <p className="mt-4 text-lg">{place.vehicle}</p>
      <p className="mt-3 max-w-prose">{place.line}</p>

      <h2 className="mt-8 font-serif text-2xl">The road</h2>
      <p className="mt-2 max-w-prose">
        The line above is the access note from the preview. It describes the last stretch, not the highway into the district. A mark that is not in that note is unknown until an editor confirms it.
      </p>

      <h2 className="mt-8 font-serif text-2xl">Vehicles</h2>
      <div className="mt-3">
        <VehicleMatrix place={place} />
      </div>

      <h2 className="mt-8 font-serif text-2xl">Nearby</h2>
      {nearby.length === 0 ? (
        <p className="mt-2">No other preview place is listed in this district yet.</p>
      ) : (
        <ul className="mt-2">
          {nearby.map((item) => (
            <li key={item.slug}>
              <Link href={`/places/${item.slug}`}>{item.name}</Link>
              <span className="text-sm text-ink/70"> — {item.vehicle}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
