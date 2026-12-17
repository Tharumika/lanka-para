"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers, Locate, Search, X } from "lucide-react";
import type * as Leaflet from "leaflet";
import { DISTRICT_PROVINCE, PLACES, PROVINCE_COLOUR, PROVINCES, type Mark, type Place } from "@/lib/catalog";
import {
  FILTERS,
  FILTER_NAME,
  MARK_ORDER,
  MARK_TITLE,
  verdictFor,
  type FilterId,
} from "@/lib/vehicles";
import { ISLAND_BOUNDS, VERDICT_COLOUR, addBaseTiles, pinIcon, reducedMotion, type LeafletNS } from "@/lib/map";
import { VerdictBadge } from "@/components/VerdictBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import "leaflet/dist/leaflet.css";

type Area = { kind: "province" | "district"; name: string } | null;
type Boundary = "provinces" | "districts";

type Row = { place: Place; verdict: Mark | null };

const pressed =
  "aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary data-[pressed]:bg-primary data-[pressed]:text-primary-foreground data-[pressed]:border-primary";

function areaMatches(place: Place, area: Area) {
  if (!area) return true;
  return area.kind === "province" ? place.province === area.name : place.district === area.name;
}

function featureName(layer: Leaflet.Layer) {
  return (layer as unknown as { feature: { properties: { shapeName: string } } }).feature.properties.shapeName;
}

export function Explorer() {
  const mapNode = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const L = useRef<LeafletNS | null>(null);
  const map = useRef<Leaflet.Map | null>(null);
  const pins = useRef<Leaflet.LayerGroup | null>(null);
  const provinceLayer = useRef<Leaflet.GeoJSON | null>(null);
  const districtLayer = useRef<Leaflet.GeoJSON | null>(null);
  const restyle = useRef<() => void>(() => {});
  const initialFly = useRef(false);

  const [ready, setReady] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [vehicle, setVehicle] = useState<FilterId>("any");
  const [selected, setSelected] = useState<string | null>(null);
  const [area, setArea] = useState<Area>(null);
  const [boundary, setBoundary] = useState<Boundary>("provinces");

  /* Read the shared link once. */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get("v") as FilterId | null;
    if (v && FILTERS.some((item) => item.id === v)) setVehicle(v);
    setQuery(params.get("q") ?? "");
    const p = params.get("p");
    if (p && PLACES.some((place) => place.slug === p)) setSelected(p);
    const a = params.get("a");
    if (a) {
      const [kind, ...rest] = a.split(":");
      const name = rest.join(":");
      if ((kind === "province" && PROVINCES.includes(name)) || (kind === "district" && name in DISTRICT_PROVINCE)) {
        setArea({ kind, name });
        if (kind === "district") setBoundary("districts");
      }
    }
    setHydrated(true);
  }, []);

  /* Keep the address in step, so a view can be sent to someone. */
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (vehicle !== "any") params.set("v", vehicle);
    if (query.trim()) params.set("q", query.trim());
    if (selected) params.set("p", selected);
    if (area) params.set("a", `${area.kind}:${area.name}`);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [hydrated, vehicle, query, selected, area]);

  const rows = useMemo<Row[]>(() => {
    const text = query.trim().toLowerCase();
    return PLACES.filter((place) => {
      if (!areaMatches(place, area)) return false;
      if (!text) return true;
      return `${place.name} ${place.district} ${place.province}`.toLowerCase().includes(text);
    }).map((place) => ({ place, verdict: verdictFor(place, vehicle) }));
  }, [query, area, vehicle]);

  const groups = useMemo(() => {
    if (vehicle === "any") return [{ key: "all", title: null as string | null, items: rows }];
    return MARK_ORDER.map((mark) => ({
      key: mark,
      title: MARK_TITLE[mark],
      items: rows.filter((row) => row.verdict === mark),
    })).filter((group) => group.items.length > 0);
  }, [rows, vehicle]);

  const counts = useMemo(() => {
    const result = { can: 0, no: 0, unknown: 0, local: 0 } as Record<Mark, number>;
    rows.forEach((row) => {
      if (row.verdict) result[row.verdict] += 1;
    });
    return result;
  }, [rows]);

  const current = rows.find((row) => row.place.slug === selected) ?? null;
  const filtered = vehicle !== "any" || query.trim() !== "" || area !== null;

  const select = useCallback((slug: string | null) => {
    setSelected(slug);
    if (!slug || !map.current) return;
    const place = PLACES.find((item) => item.slug === slug);
    if (!place) return;
    map.current.flyTo([place.lat, place.lng], Math.max(map.current.getZoom(), 10), {
      animate: !reducedMotion(),
      duration: 0.6,
    });
  }, []);

  function clearAll() {
    setQuery("");
    setVehicle("any");
    setArea(null);
    setSelected(null);
  }

  const selectedRef = useRef<string | null>(null);
  const areaRef = useRef<Area>(null);
  useEffect(() => {
    selectedRef.current = selected;
    areaRef.current = area;
  }, [selected, area]);

  /* Build the map once. */
  useEffect(() => {
    let cancelled = false;
    let observer: ResizeObserver | null = null;
    (async () => {
      try {
        const leaflet = await import("leaflet");
        if (cancelled || !mapNode.current || map.current) return;
        L.current = leaflet;
        const instance = leaflet.map(mapNode.current, {
          zoomControl: false,
          minZoom: 6,
          zoomSnap: 0.25,
          zoomDelta: 0.5,
          maxBounds: [
            [4.6, 78.6],
            [10.8, 83.0],
          ],
          maxBoundsViscosity: 0.7,
        });
        instance.fitBounds(ISLAND_BOUNDS);
        const syncZoom = () => instance.getContainer().classList.toggle("zoom-low", instance.getZoom() < 8.25);
        instance.on("zoomend", syncZoom);
        syncZoom();
        leaflet.control.zoom({ position: "bottomright" }).addTo(instance);
        addBaseTiles(leaflet, instance);

        const [provinceData, districtData] = await Promise.all([
          fetch("/data/provinces.geojson").then((response) => response.json()),
          fetch("/data/districts.geojson").then((response) => response.json()),
        ]);
        if (cancelled) {
          instance.remove();
          return;
        }

        const attach = (kind: "province" | "district") => (feature: unknown, layer: Leaflet.Layer) => {
          void feature;
          const name = featureName(layer);
          layer.on({
            click: () => {
              setArea({ kind, name });
              setSelected(null);
            },
            mouseover: () => (layer as Leaflet.Path).setStyle({ fillOpacity: 0.3 }),
            mouseout: () => restyle.current(),
          });
          layer.bindTooltip(name, {
            permanent: true,
            interactive: false,
            direction: "center",
            className: `para-area-label ${kind}`,
          });
        };

        provinceLayer.current = leaflet.geoJSON(provinceData, { onEachFeature: attach("province") });
        districtLayer.current = leaflet.geoJSON(districtData, { onEachFeature: attach("district") });
        pins.current = leaflet.layerGroup().addTo(instance);
        map.current = instance;

        /* The panel resizes with the window. Keep the map honest about its size. */
        const node = mapNode.current;
        let width = node.clientWidth;
        observer = new ResizeObserver(() => {
          instance.invalidateSize();
          if (Math.abs(node.clientWidth - width) > 40 && !selectedRef.current && !areaRef.current) {
            instance.fitBounds(ISLAND_BOUNDS, { padding: [28, 28], animate: false });
          }
          width = node.clientWidth;
        });
        observer.observe(node);
        setReady(true);
      } catch {
        setMapFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  /* Boundaries: which layer, and how it is shaded. */
  useEffect(() => {
    if (!ready || !map.current || !provinceLayer.current || !districtLayer.current) return;
    const instance = map.current;
    const shown = boundary === "provinces" ? provinceLayer.current : districtLayer.current;
    const hidden = boundary === "provinces" ? districtLayer.current : provinceLayer.current;
    if (instance.hasLayer(hidden)) instance.removeLayer(hidden);
    if (!instance.hasLayer(shown)) shown.addTo(instance);

    restyle.current = () => {
      provinceLayer.current?.eachLayer((layer) => {
        const name = featureName(layer);
        const owner = name;
        const inside =
          !area || (area.kind === "province" ? area.name === owner : DISTRICT_PROVINCE[area.name] === owner);
        const colour = PROVINCE_COLOUR[name] ?? "#1A2E26";
        (layer as Leaflet.Path).setStyle({
          color: colour,
          weight: area?.kind === "province" && inside ? 2.5 : 1.4,
          fillColor: colour,
          fillOpacity: inside ? (area ? 0.16 : 0.1) : 0.02,
          opacity: inside ? 0.9 : 0.3,
        });
      });
      districtLayer.current?.eachLayer((layer) => {
        const name = featureName(layer);
        const province = DISTRICT_PROVINCE[name];
        const colour = PROVINCE_COLOUR[province] ?? "#1A2E26";
        const chosen = area?.kind === "district" && area.name === name;
        const inside =
          !area || (area.kind === "district" ? area.name === name : area.name === province);
        (layer as Leaflet.Path).setStyle({
          color: colour,
          weight: chosen ? 3 : 1.2,
          fillColor: colour,
          fillOpacity: chosen ? 0.28 : inside ? 0.1 : 0.02,
          opacity: inside ? 0.9 : 0.3,
        });
      });
    };
    restyle.current();
  }, [ready, boundary, area]);

  /* Fit the map to the chosen area. */
  useEffect(() => {
    if (!ready || !map.current) return;
    const instance = map.current;
    const options = { padding: [28, 28] as [number, number], animate: !reducedMotion() };
    if (!area) {
      if (initialFly.current) instance.fitBounds(ISLAND_BOUNDS, options);
      return;
    }
    const source = area.kind === "province" ? provinceLayer.current : districtLayer.current;
    source?.eachLayer((layer) => {
      if (featureName(layer) === area.name) {
        const bounds = (layer as Leaflet.Polygon).getBounds();
        if (bounds.isValid()) instance.fitBounds(bounds, options);
      }
    });
  }, [ready, area]);

  /* Pins. */
  useEffect(() => {
    if (!ready || !L.current || !pins.current) return;
    const leaflet = L.current;
    const layer = pins.current;
    layer.clearLayers();
    rows.forEach(({ place, verdict }) => {
      const colour = vehicle === "any" ? PROVINCE_COLOUR[place.province] : VERDICT_COLOUR[verdict ?? "unknown"];
      const marker = leaflet.marker([place.lat, place.lng], {
        icon: pinIcon(leaflet, colour, place.slug === selected),
        title: place.name,
        riseOnHover: true,
        zIndexOffset: place.slug === selected ? 1000 : 0,
      });
      marker.on("click", () => select(place.slug));
      marker.bindTooltip(place.name, { direction: "top", offset: [0, -12] });
      layer.addLayer(marker);
    });
  }, [ready, rows, selected, vehicle, select]);

  /* A shared link may point at a place. */
  useEffect(() => {
    if (!ready || !hydrated || initialFly.current) return;
    initialFly.current = true;
    if (selected) select(selected);
  }, [ready, hydrated, selected, select]);

  /* Keep the chosen row in view. */
  useEffect(() => {
    if (!selected) return;
    document.getElementById(`row-${selected}`)?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  /* Keyboard: / searches, Escape lets go of the place. */
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") {
        if (typing) (target as HTMLElement).blur();
        else setSelected(null);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const provinceOfArea = area ? (area.kind === "province" ? area.name : DISTRICT_PROVINCE[area.name]) : null;
  const districtChips = provinceOfArea
    ? Object.keys(DISTRICT_PROVINCE).filter((name) => DISTRICT_PROVINCE[name] === provinceOfArea)
    : [];

  return (
    <div className="grid h-[calc(100dvh-3.5rem)] grid-cols-[minmax(0,1fr)] grid-rows-[minmax(220px,42dvh)_minmax(0,1fr)] overflow-hidden bg-background md:grid-cols-[400px_minmax(0,1fr)] md:grid-rows-1">
      <section aria-label="Map" className="relative order-1 min-h-0 md:order-2">
        <div ref={mapNode} className="absolute inset-0 bg-[#e9eeea]" />

        {mapFailed && (
          <p className="absolute inset-x-4 top-4 z-[600] rounded-lg bg-card p-3 text-sm ring-1 ring-foreground/10">
            The map could not load. The list still works, and every place opens on its own page.
          </p>
        )}

        <div className="absolute top-3 right-3 z-[500] flex items-center gap-2">
          <ToggleGroup
            value={[boundary]}
            onValueChange={(next) => setBoundary((next[0] as Boundary) ?? boundary)}
            variant="outline"
            spacing={0}
            aria-label="Outlines"
            className="bg-card shadow-sm"
          >
            <ToggleGroupItem value="provinces" className={`h-8 px-3 ${pressed}`}>
              <Layers /> Provinces
            </ToggleGroupItem>
            <ToggleGroupItem value="districts" className={`h-8 px-3 ${pressed}`}>
              Districts
            </ToggleGroupItem>
          </ToggleGroup>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="bg-card shadow-sm"
            aria-label="Show the whole island"
            onClick={() => {
              setArea(null);
              setSelected(null);
              map.current?.fitBounds(ISLAND_BOUNDS, { padding: [28, 28], animate: !reducedMotion() });
            }}
          >
            <Locate />
          </Button>
        </div>

        {vehicle !== "any" && (
          <ul className="absolute top-3 left-3 z-[500] hidden gap-3 rounded-full bg-card px-3 py-1.5 text-xs shadow-sm ring-1 ring-foreground/10 sm:flex">
            {(["can", "unknown", "no"] as Mark[]).map((mark) => (
              <li key={mark} className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full" style={{ background: VERDICT_COLOUR[mark] }} />
                {mark === "can" ? "Can" : mark === "no" ? "Turn around" : "Not marked"}
              </li>
            ))}
          </ul>
        )}

        {current && (
          <article
            aria-live="polite"
            className="absolute right-3 bottom-3 left-3 z-[500] rounded-xl bg-card p-4 shadow-lg ring-1 ring-foreground/10 md:right-auto md:w-[360px]"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setSelected(null)}
              className="absolute top-2 right-2 grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted"
            >
              <X className="size-4" />
            </button>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="size-2 rounded-full" style={{ background: PROVINCE_COLOUR[current.place.province] }} />
              {current.place.district}, {current.place.province}
            </p>
            <h2 className="mt-1 pr-6 font-serif text-2xl leading-tight">{current.place.name}</h2>
            <p className="mt-2 text-sm">{current.place.vehicle}</p>
            <div className="mt-3 flex items-center justify-between gap-2">
              {current.verdict ? (
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  For {FILTER_NAME[vehicle]} <VerdictBadge mark={current.verdict} />
                </span>
              ) : (
                <span />
              )}
              <Button render={<Link href={`/places/${current.place.slug}`} />} size="sm">
                Open place <ArrowRight />
              </Button>
            </div>
          </article>
        )}
      </section>

      <aside className="order-2 flex min-h-0 flex-col border-t bg-card md:order-1 md:border-t-0 md:border-r">
        <div className="grid gap-3 border-b p-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={searchRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected(null);
              }}
              placeholder="Search a place or district"
              aria-label="Search places"
              className="h-10 bg-background pr-9 pl-9"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border bg-muted px-1.5 text-[10px] text-muted-foreground md:block">
                /
              </kbd>
            )}
          </div>

          <div>
            <p className="mb-1.5 text-xs font-medium text-muted-foreground max-md:hidden">How are you getting there?</p>
            <ToggleGroup
              value={[vehicle]}
              onValueChange={(next) => setVehicle((next[0] as FilterId) ?? "any")}
              variant="outline"
              spacing={1}
              aria-label="How you are getting there"
              className="grid w-full grid-cols-5 max-md:flex max-md:overflow-x-auto max-md:pb-1"
            >
              {FILTERS.map((item) => {
                const Icon = item.icon;
                return (
                  <ToggleGroupItem
                    key={item.id}
                    value={item.id}
                    aria-label={item.label}
                    className={`h-14 flex-col gap-1 px-1 text-[11px] leading-none max-md:h-12 max-md:min-w-16 ${pressed}`}
                  >
                    <Icon className="size-5" />
                    {item.label}
                  </ToggleGroupItem>
                );
              })}
            </ToggleGroup>
          </div>
        </div>

        <div className="grid gap-2 border-b px-3 py-2.5">
          <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none]" role="group" aria-label="Province">
            <Button
              type="button"
              size="xs"
              variant={area === null ? "default" : "outline"}
              aria-pressed={area === null}
              onClick={() => {
                setArea(null);
                setSelected(null);
              }}
            >
              Whole island
            </Button>
            {PROVINCES.map((name) => {
              const active = provinceOfArea === name;
              return (
                <Button
                  key={name}
                  type="button"
                  size="xs"
                  variant={active && area?.kind === "province" ? "default" : "outline"}
                  aria-pressed={active && area?.kind === "province"}
                  className="shrink-0"
                  onClick={() => {
                    setArea({ kind: "province", name });
                    setSelected(null);
                  }}
                >
                  <span className="size-2 rounded-full" style={{ background: PROVINCE_COLOUR[name] }} />
                  {name}
                </Button>
              );
            })}
          </div>
          {districtChips.length > 0 && (
            <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none]" role="group" aria-label="District">
              {districtChips.map((name) => {
                const active = area?.kind === "district" && area.name === name;
                return (
                  <Button
                    key={name}
                    type="button"
                    size="xs"
                    variant={active ? "default" : "secondary"}
                    aria-pressed={active}
                    className="shrink-0"
                    onClick={() => {
                      setArea(active ? { kind: "province", name: DISTRICT_PROVINCE[name] } : { kind: "district", name });
                      setSelected(null);
                    }}
                  >
                    {name}
                  </Button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-b px-3 py-2 text-xs text-muted-foreground">
          <p aria-live="polite">
            {vehicle === "any" ? (
              <>
                {rows.length} {rows.length === 1 ? "place" : "places"}
              </>
            ) : (
              <>
                <b className="text-leaf">{counts.can}</b> you can reach · <b className="text-earth">{counts.no}</b> turn around ·{" "}
                {counts.unknown} not marked
              </>
            )}
          </p>
          {filtered && (
            <button type="button" onClick={clearAll} className="font-medium text-primary hover:underline">
              Reset
            </button>
          )}
        </div>

        <ul ref={listRef} className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:thin]">
          {rows.length === 0 && (
            <li className="px-4 py-10 text-center text-sm text-muted-foreground">
              Nothing here matches.
              <br />
              <button type="button" onClick={clearAll} className="mt-2 font-medium text-primary hover:underline">
                Clear filters
              </button>
            </li>
          )}
          {groups.map((group) => (
            <li key={group.key}>
              {group.title && (
                <p className="sticky top-0 z-10 flex items-center gap-2 border-b bg-muted/90 px-3 py-1.5 text-xs font-medium backdrop-blur">
                  <span className="size-2 rounded-full" style={{ background: VERDICT_COLOUR[group.key as Mark] }} />
                  {group.title}
                  <span className="text-muted-foreground">{group.items.length}</span>
                </p>
              )}
              <ul>
                {group.items.map(({ place, verdict }) => {
                  const active = place.slug === selected;
                  return (
                    <li key={place.slug} id={`row-${place.slug}`}>
                      <button
                        type="button"
                        onClick={() => select(place.slug)}
                        aria-current={active ? "true" : undefined}
                        className={`flex w-full items-center gap-3 border-b border-l-4 px-3 py-2.5 text-left transition-colors ${
                          active ? "bg-accent" : "hover:bg-muted/70"
                        }`}
                        style={{ borderLeftColor: active ? PROVINCE_COLOUR[place.province] : "transparent" }}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{place.name}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {place.district}, {place.province}
                          </span>
                        </span>
                        {verdict && vehicle !== "any" ? <VerdictBadge mark={verdict} /> : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
