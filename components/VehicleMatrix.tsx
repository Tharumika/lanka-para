import { Ban, Check, CircleHelp, UserRound } from "lucide-react";
import { VEHICLES, type Mark, type Place } from "@/lib/catalog";
import { VEHICLE_ICON } from "@/lib/vehicles";
import { cn } from "@/lib/utils";

const cell: Record<Mark, { text: string; box: string; Icon: typeof Check }> = {
  can: { text: "Can finish", box: "border-leaf/50 bg-leaf/10", Icon: Check },
  no: { text: "Turn around", box: "border-earth/50 bg-earth/10", Icon: Ban },
  local: { text: "Local driver", box: "border-palmyra bg-palmyra/20", Icon: UserRound },
  unknown: { text: "Not marked", box: "border-dashed border-ink/25 bg-transparent", Icon: CircleHelp },
};

const mark: Record<Mark, string> = {
  can: "bg-leaf text-white",
  no: "bg-earth text-white",
  local: "bg-palmyra text-ink",
  unknown: "bg-ink/10 text-ink/70",
};

export function VehicleMatrix({ place }: { place: Place }) {
  return (
    <ul className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 xl:grid-cols-3">
      {VEHICLES.map((vehicle) => {
        const value = place.marks[vehicle];
        const Icon = VEHICLE_ICON[vehicle];
        const { text, box, Icon: Status } = cell[value];
        return (
          <li key={vehicle} className={cn("flex items-center gap-3 rounded-xl border p-3", box)}>
            <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg", mark[value])}>
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-sm leading-tight font-medium">{vehicle}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Status className="size-3" aria-hidden />
                {text}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
