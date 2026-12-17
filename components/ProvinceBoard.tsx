import Link from "next/link";
import { DISTRICT_PROVINCE, PLACES, PROVINCE_COLOUR, districtSlug } from "@/lib/catalog";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const rows = [
  ["Northern"],
  ["North Western", "North Central", "Eastern"],
  ["Western", "Central", "Uva"],
  ["Sabaragamuwa", "Southern"],
];

export function ProvinceBoard() {
  return (
    <div className="grid gap-3">
      {rows.map((row) => (
        <div
          key={row.join("-")}
          className={
            row.length === 1
              ? "grid gap-3"
              : row.length === 2
                ? "grid gap-3 sm:grid-cols-2"
                : "grid gap-3 lg:grid-cols-3"
          }
        >
          {row.map((province) => {
            const districts = Object.entries(DISTRICT_PROVINCE).filter(([, name]) => name === province);
            const count = PLACES.filter((place) => place.province === province).length;
            return (
              <Card key={province} className="border-t-4" style={{ borderTopColor: PROVINCE_COLOUR[province] }}>
                <CardHeader>
                  <CardTitle className="font-serif text-xl">{province}</CardTitle>
                  <CardDescription>{count} places</CardDescription>
                </CardHeader>
                <div className="flex flex-wrap gap-2 px-4 pb-4">
                  {districts.map(([district]) => (
                    <Link key={district} href={`/districts/${districtSlug(district)}`}>
                      <Badge variant="secondary">{district}</Badge>
                    </Link>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      ))}
    </div>
  );
}
