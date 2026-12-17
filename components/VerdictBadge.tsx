import { Ban, Check, CircleHelp, UserRound } from "lucide-react";
import type { Mark } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const style: Record<Mark, { label: string; className: string; Icon: typeof Check }> = {
  can: { label: "Can", className: "bg-leaf text-white", Icon: Check },
  no: { label: "Turn around", className: "bg-earth text-white", Icon: Ban },
  local: { label: "Local driver", className: "bg-palmyra text-ink", Icon: UserRound },
  unknown: { label: "Not marked", className: "border border-ink/25 bg-transparent text-ink/70", Icon: CircleHelp },
};

export function VerdictBadge({ mark, className }: { mark: Mark; className?: string }) {
  const { label, className: tone, Icon } = style[mark];
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-xs font-medium whitespace-nowrap",
        tone,
        className
      )}
    >
      <Icon className="size-3.5" aria-hidden />
      {label}
    </span>
  );
}
