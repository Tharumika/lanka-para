import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MapPinned } from "lucide-react";
import { Page } from "@/components/Page";
import { PlaceList } from "@/components/PlaceList";
import { Button } from "@/components/ui/button";
import { DISTRICT_PROVINCE, PROVINCE_COLOUR, districtBySlug, districtSlug, placesInDistrict } from "@/lib/catalog";

export function generateStaticParams() {
  return Object.keys(DISTRICT_PROVINCE).map((name) => ({ district: districtSlug(name) }));
}

export async function generateMetadata({ params }: { params: Promise<{ district: string }> }) {
  const { district } = await params;
  const name = districtBySlug(district);
  return { title: name ? `${name} — Para` : "District — Para" };
}

export default async function DistrictPage({ params }: { params: Promise<{ district: string }> }) {
  const { district } = await params;
  const name = districtBySlug(district);
  if (!name) notFound();
  const province = DISTRICT_PROVINCE[name];
  const places = placesInDistrict(name);

  return (
    <Page>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/districts" className="text-muted-foreground">
          Districts
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{province}</span>
      </nav>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-5xl md:text-6xl">{name}</h1>
          <div className="mt-3 h-1.5 w-24 rounded-full" style={{ background: PROVINCE_COLOUR[province] }} />
        </div>
        <Button variant="outline" className="h-10 bg-card" render={<Link href={`/?a=district:${encodeURIComponent(name)}`} />}>
          <MapPinned /> Show on the map
        </Button>
      </div>
      <p className="mt-5 mb-6 max-w-xl text-muted-foreground">
        {places.length === 0
          ? "This district is on the island. This reading does not have a place pinned here yet."
          : `${places.length} ${places.length === 1 ? "place" : "places"} you can open from here.`}
      </p>
      <PlaceList items={places.map((place) => ({ place }))} />
    </Page>
  );
}
