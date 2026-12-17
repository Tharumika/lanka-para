"use client";

import { useEffect, useRef } from "react";
import type * as Leaflet from "leaflet";
import { PROVINCE_COLOUR, type Place } from "@/lib/catalog";
import { addBaseTiles, pinIcon } from "@/lib/map";
import "leaflet/dist/leaflet.css";

export function PlaceMap({ place }: { place: Place }) {
  const node = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let instance: Leaflet.Map | null = null;
    let cancelled = false;
    (async () => {
      const L = await import("leaflet");
      if (cancelled || !node.current) return;
      instance = L.map(node.current, { zoomControl: false, scrollWheelZoom: false, attributionControl: true }).setView(
        [place.lat, place.lng],
        9
      );
      addBaseTiles(L, instance);
      L.control.zoom({ position: "bottomright" }).addTo(instance);
      const colour = PROVINCE_COLOUR[place.province];
      try {
        const districts = await fetch("/data/districts.geojson").then((response) => response.json());
        if (cancelled || !instance) return;
        const layer = L.geoJSON(districts, {
          filter: (feature) => feature.properties?.shapeName === place.district,
          style: { color: colour, weight: 2, fillColor: colour, fillOpacity: 0.12, dashArray: "5 4" },
          interactive: false,
        }).addTo(instance);
        const bounds = layer.getBounds();
        if (bounds.isValid()) instance.fitBounds(bounds, { padding: [20, 20], maxZoom: 11 });
      } catch {
        /* The pin alone is enough. */
      }
      L.marker([place.lat, place.lng], { icon: pinIcon(L, colour, true), keyboard: false }).addTo(instance);
    })();
    return () => {
      cancelled = true;
      instance?.remove();
    };
  }, [place]);

  return <div ref={node} role="img" aria-label={`Map showing ${place.name} in ${place.district} district`} className="h-full w-full bg-[#e9eeea]" />;
}
