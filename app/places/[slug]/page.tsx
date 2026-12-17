import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Info, MapPinned, Navigation } from "lucide-react";
import { Page } from "@/components/Page";
import { PlaceList } from "@/components/PlaceList";
import { PlaceMapClient } from "@/components/PlaceMapClient";
import { VehicleMatrix } from "@/components/VehicleMatrix";
import { Button } from "@/components/ui/button";
import { PLACES, PROVINCE_COLOUR, districtSlug, placeBySlug, placesInDistrict } from "@/lib/catalog";

export function generateStaticParams() {
  return PLACES.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = placeBySlug(slug);
  return { title: place ? `${place.name} — Para` : "Place — Para" };
}

export default async function PlacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = placeBySlug(slug);
  if (!place) notFound();
  const nearby = placesInDistrict(place.district).filter((item) => item.slug !== place.slug);
  const colour = PROVINCE_COLOUR[place.province];

  return (
    <Page>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="text-muted-foreground">
          Map
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href={`/districts/${districtSlug(place.district)}`} className="text-muted-foreground">
          {place.district}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{place.name}</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="size-2.5 rounded-full" style={{ background: colour }} />
            {place.district} district, {place.province} province
          </p>
          <h1 className="mt-2 font-serif text-5xl leading-[1.05] md:text-6xl">{place.name}</h1>

          <div className="mt-6 flex items-start gap-4 rounded-2xl bg-ink p-5 text-mist">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist/15">
              <Navigation className="size-5" />
            </span>
            <div>
              <p className="text-xs text-mist/70">The last stretch</p>
              <p className="mt-0.5 font-serif text-2xl leading-snug">{place.vehicle}</p>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{place.line}</p>

          <h2 className="mt-10 font-serif text-3xl">Can you get there?</h2>
          <p className="mt-1 mb-4 flex items-start gap-2 text-sm text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0" />
            Marked only from the access note above. A vehicle the note does not mention is left unmarked, not guessed.
          </p>
          <VehicleMatrix place={place} />

          {nearby.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 font-serif text-3xl">Also in {place.district}</h2>
              <PlaceList items={nearby.map((item) => ({ place: item }))} />
            </section>
          )}
        </div>

        <aside className="grid content-start gap-3 lg:sticky lg:top-20 lg:self-start">
          <div className="h-72 overflow-hidden rounded-2xl ring-1 ring-foreground/10 lg:h-80">
            <PlaceMapClient place={place} />
          </div>
          <Button variant="outline" size="lg" className="h-10 bg-card" render={<Link href={`/?p=${place.slug}`} />}>
            <MapPinned /> Open on the island map
          </Button>
          <p className="text-xs text-muted-foreground">
            The pin is a preview point for navigation, not a surveyed gate. Ticket prices, ferry times and permits change:
            confirm at the counter.
          </p>
        </aside>
      </div>
    </Page>
  );
}
