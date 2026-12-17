"use client";

import dynamic from "next/dynamic";
import type { Place } from "@/lib/catalog";
import { Skeleton } from "@/components/ui/skeleton";

const PlaceMap = dynamic(() => import("@/components/PlaceMap").then((module) => module.PlaceMap), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-none" />,
});

export function PlaceMapClient({ place }: { place: Place }) {
  return <PlaceMap place={place} />;
}
