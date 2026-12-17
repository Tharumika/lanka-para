import { VEHICLES } from "@/lib/catalog";

const marks = [
  ["Can", "That vehicle can finish the last stretch in the note."],
  ["Local driver", "Possible with someone who drives that road for a living. This reading does not use that mark yet."],
  ["No", "Turn around. The access note says so."],
  ["Unknown", "The note does not say. Para does not guess."],
];

export default function RoadsPage() {
  return (
    <article className="max-w-3xl">
      <h1 className="font-serif text-4xl">Roads</h1>
      <p className="mt-4 max-w-prose">
        The highway into a district is not the verdict. The narrow piece at the end is. Every place uses the same thirteen ways of arriving, in the same order, so two places can be compared.
      </p>
      <ol className="mt-6 list-decimal pl-5">
        {VEHICLES.map((vehicle) => (
          <li key={vehicle}>{vehicle}</li>
        ))}
      </ol>
      <h2 className="mt-8 font-serif text-2xl">The four marks</h2>
      <ul className="mt-3 max-w-prose">
        {marks.map(([name, line]) => (
          <li key={name} className="mt-2">
            <strong>{name}.</strong> {line}
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-prose text-sm">
        Small car means a low car, such as an Alto or a WagonR. On this reading, Meemure is the test: a van or a four-wheel drive can finish the road from Hunnasgiriya, and a small car cannot. Everything the note does not mention stays unknown.
      </p>
    </article>
  );
}
