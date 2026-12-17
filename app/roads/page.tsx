import Link from "next/link";
import { Page } from "@/components/Page";
import { VerdictBadge } from "@/components/VerdictBadge";
import { VEHICLES, type Mark } from "@/lib/catalog";
import { VEHICLE_ICON } from "@/lib/vehicles";

const marks: { mark: Mark; line: string }[] = [
  { mark: "can", line: "The access note says this vehicle gets through the last stretch." },
  { mark: "local", line: "Someone who drives that road for a living. A hired car from town is a different thing." },
  { mark: "no", line: "The note says this vehicle should stop. Meemure is the example: a small car does not go in." },
  { mark: "unknown", line: "The note is silent. Para leaves it blank instead of inventing a yes." },
];

export default function RoadsPage() {
  return (
    <Page>
      <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-5xl">The last stretch decides. The highway does not.</h1>
      <p className="mt-3 max-w-xl text-lg text-muted-foreground">
        Every place is marked the same way, so a van in Matale can be compared with a ferry in Jaffna.
      </p>

      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {marks.map(({ mark, line }) => (
          <section key={mark} className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
            <VerdictBadge mark={mark} />
            <p className="mt-3 text-sm leading-relaxed">{line}</p>
          </section>
        ))}
      </div>

      <h2 className="mt-12 font-serif text-3xl">Thirteen ways in</h2>
      <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {VEHICLES.map((vehicle) => {
          const Icon = VEHICLE_ICON[vehicle];
          return (
            <li key={vehicle} className="flex items-center gap-3 rounded-xl bg-card p-3 ring-1 ring-foreground/10">
              <Icon className="size-5 text-primary" aria-hidden />
              <span className="text-sm">{vehicle}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">
        Small car means a low car, an Alto or a WagonR. See it on <Link href="/places/meemure">Meemure</Link>.
      </p>
    </Page>
  );
}
