import type * as Leaflet from "leaflet";

export type LeafletNS = typeof Leaflet;

export const VERDICT_COLOUR = {
  can: "#2F6A4C",
  no: "#9C3B28",
  local: "#C6A15A",
  unknown: "#7C8C84",
} as const;

export const ISLAND_BOUNDS: Leaflet.LatLngBoundsLiteral = [
  [5.8, 79.55],
  [9.95, 82.0],
];

const BASE = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas";

export function addBaseTiles(L: LeafletNS, map: Leaflet.Map) {
  L.tileLayer(`${BASE}/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`, {
    attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
    maxZoom: 16,
  }).addTo(map);
}

export function pinIcon(L: LeafletNS, colour: string, selected: boolean) {
  const size = selected ? 26 : 20;
  return L.divIcon({
    className: `para-pin-wrap${selected ? " is-selected" : ""}`,
    html: `<span class="para-pin" style="--c:${colour}"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
