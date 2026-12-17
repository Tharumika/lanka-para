import {
  Bike,
  Bus,
  Car,
  CarTaxiFront,
  Compass,
  Footprints,
  Motorbike,
  Mountain,
  Sailboat,
  Ship,
  TrainFront,
  Truck,
  Van,
  type LucideIcon,
} from "lucide-react";
import type { Mark, Place, Vehicle } from "@/lib/catalog";

export const FILTERS = [
  { id: "any", label: "Any", icon: Compass },
  { id: "foot", label: "Walk", icon: Footprints },
  { id: "bike", label: "Moto", icon: Motorbike },
  { id: "tuk", label: "Tuk-tuk", icon: CarTaxiFront },
  { id: "car", label: "Car", icon: Car },
  { id: "van", label: "Van", icon: Van },
  { id: "4wd", label: "4WD", icon: Mountain },
  { id: "bus", label: "Bus", icon: Bus },
  { id: "train", label: "Train", icon: TrainFront },
  { id: "boat", label: "Boat", icon: Sailboat },
] as const satisfies readonly { id: string; label: string; icon: LucideIcon }[];

export type FilterId = (typeof FILTERS)[number]["id"];

export const FILTER_NAME: Record<FilterId, string> = {
  any: "any vehicle",
  foot: "on foot",
  bike: "a motorbike",
  tuk: "a tuk-tuk",
  car: "a car",
  van: "a van",
  "4wd": "a four-wheel drive",
  bus: "a bus",
  train: "a train",
  boat: "a boat or ferry",
};

export const VEHICLE_ICON: Record<Vehicle, LucideIcon> = {
  "On foot": Footprints,
  Bicycle: Bike,
  Motorbike: Motorbike,
  "Tuk-tuk": CarTaxiFront,
  "Small car": Car,
  Car: Car,
  Van: Van,
  "High clearance": Truck,
  "Four-wheel drive": Mountain,
  Bus: Bus,
  Train: TrainFront,
  Boat: Sailboat,
  Ferry: Ship,
};

export function verdictFor(place: Place, id: FilterId): Mark | null {
  const m = place.marks;
  switch (id) {
    case "any":
      return null;
    case "foot":
      return m["On foot"];
    case "bike":
      return m.Motorbike;
    case "tuk":
      return m["Tuk-tuk"];
    case "car":
      return m.Car;
    case "van":
      return m.Van;
    case "4wd":
      return m["Four-wheel drive"];
    case "bus":
      return m.Bus;
    case "train":
      return m.Train;
    case "boat":
      if (m.Boat === "can" || m.Ferry === "can") return "can";
      if (m.Boat === "no" || m.Ferry === "no") return "no";
      return "unknown";
  }
}

export const MARK_ORDER: Mark[] = ["can", "local", "unknown", "no"];

export const MARK_TITLE: Record<Mark, string> = {
  can: "Can finish the road",
  local: "Only with a local driver",
  unknown: "Not marked yet",
  no: "Turn around",
};
