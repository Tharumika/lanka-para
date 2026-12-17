import { VEHICLES, type Mark, type Place } from "@/lib/catalog";

const label: Record<Mark, string> = {
  can: "Can",
  local: "Local driver",
  no: "No",
  unknown: "Unknown",
};

const tone: Record<Mark, string> = {
  can: "bg-leaf text-sheet",
  local: "bg-palmyra text-ink",
  no: "bg-earth text-sheet",
  unknown: "bg-sheet text-ink border border-ink/20",
};

export function VehicleMatrix({ place }: { place: Place }) {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <caption className="mb-2 text-left">
        Marks follow the access note. A vehicle the note does not mention stays unknown.
      </caption>
      <thead>
        <tr className="border-b border-ink/20">
          <th className="py-2 font-normal">Way of arriving</th>
          <th className="py-2 font-normal">Mark</th>
        </tr>
      </thead>
      <tbody>
        {VEHICLES.map((vehicle) => {
          const mark = place.marks[vehicle];
          return (
            <tr key={vehicle} className="border-b border-ink/10">
              <td className="py-2">{vehicle}</td>
              <td className="py-2">
                <span className={`inline-block px-2 py-0.5 ${tone[mark]}`}>{label[mark]}</span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
