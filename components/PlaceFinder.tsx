"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PLACES } from "@/lib/catalog";
import { FILTERS, FILTER_NAME, MARK_ORDER, verdictFor, type FilterId } from "@/lib/vehicles";
import { PlaceList } from "@/components/PlaceList";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const pressed =
  "aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary data-[pressed]:bg-primary data-[pressed]:text-primary-foreground data-[pressed]:border-primary";

export function PlaceFinder() {
  const [query, setQuery] = useState("");
  const [vehicle, setVehicle] = useState<FilterId>("any");

  const items = useMemo(() => {
    const text = query.trim().toLowerCase();
    const list = PLACES.filter((place) =>
      text ? `${place.name} ${place.district} ${place.province}`.toLowerCase().includes(text) : true
    ).map((place) => ({ place, verdict: verdictFor(place, vehicle) }));
    if (vehicle === "any") return list;
    return [...list].sort(
      (a, b) => MARK_ORDER.indexOf(a.verdict ?? "unknown") - MARK_ORDER.indexOf(b.verdict ?? "unknown")
    );
  }, [query, vehicle]);

  return (
    <div className="grid gap-5">
      <div className="grid gap-3 md:grid-cols-[minmax(0,420px)_1fr] md:items-center">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a place or district"
            aria-label="Search places"
            className="h-11 bg-card pl-9"
          />
        </div>
        <ToggleGroup
          value={[vehicle]}
          onValueChange={(next) => setVehicle((next[0] as FilterId) ?? "any")}
          variant="outline"
          spacing={1}
          aria-label="How you are getting there"
          className="flex w-full flex-wrap"
        >
          {FILTERS.map((item) => {
            const Icon = item.icon;
            return (
              <ToggleGroupItem key={item.id} value={item.id} className={`h-9 px-3 ${pressed}`}>
                <Icon /> {item.label}
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>
      </div>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {items.length} {items.length === 1 ? "place" : "places"}
        {vehicle !== "any" ? `, ordered by what ${FILTER_NAME[vehicle]} can do` : ""}
      </p>
      <PlaceList items={items} />
    </div>
  );
}
