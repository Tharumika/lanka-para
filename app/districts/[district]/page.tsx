import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceList } from "@/components/PlaceList";
import { DISTRICT_PROVINCE, districtBySlug, districtSlug, placesInDistrict } from "@/lib/catalog";

export function generateStaticParams() {
  return Object.keys(DISTRICT_PROVINCE).map((name) => ({ district: districtSlug(name) }));
}

export function generateMetadata({ params }: { params: Promise<{ district: string }> }) {
  return params.then(({ district }) => {
    const name = districtBySlug(district);
    return { title: name ? `${name} — Para` : "District — Para" };
  });
}

export default async function DistrictPage({ params }: { params: Promise<{ district: string }> }) {
  const { district } = await params;
  const name = districtBySlug(district);
  if (!name) notFound();
  const places = placesInDistrict(name);
  return (
    <div>
      <p className="text-sm">
        <Link href="/districts">Districts</Link>
        <span className="px-2 text-ink/40">/</span>
        {DISTRICT_PROVINCE[name]}
      </p>
      <h1 className="mt-2 font-serif text-4xl">{name}</h1>
      <p className="mt-3 max-w-prose">
        {places.length === 0
          ? "This district is on the map. The preview list does not have a place here yet."
          : `${places.length} ${places.length === 1 ? "place" : "places"} from the preview.`}
      </p>
      <div className="mt-6">
        <PlaceList places={places} />
      </div>
    </div>
  );
}
