import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROVINCE_COLOUR, type Mark, type Place } from "@/lib/catalog";
import { VerdictBadge } from "@/components/VerdictBadge";

export type Item = { place: Place; verdict?: Mark | null };

export function PlaceList({ items }: { items: Item[] }) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-ink/25 bg-card px-4 py-12 text-center text-muted-foreground">
        Nothing matches. Try another vehicle, or clear the search.
      </p>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ place, verdict }) => (
        <li key={place.slug}>
          <Link
            href={`/places/${place.slug}`}
            className="group flex h-full flex-col gap-3 rounded-xl border-t-4 bg-card p-4 no-underline ring-1 ring-foreground/10 transition-colors hover:bg-white"
            style={{ borderTopColor: PROVINCE_COLOUR[place.province] }}
          >
            <span className="flex items-start justify-between gap-2">
              <span>
                <span className="block font-serif text-xl leading-tight text-foreground">{place.name}</span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {place.district}, {place.province}
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
            <span className="text-sm text-foreground/80">{place.vehicle}</span>
            {verdict ? <VerdictBadge mark={verdict} className="mt-auto w-fit" /> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
