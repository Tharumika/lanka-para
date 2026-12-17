import { PlaceList } from "@/components/PlaceList";
import { PLACES } from "@/lib/catalog";

export default function PlacesPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl">Places</h1>
      <p className="mt-2 max-w-prose text-sm">
        {PLACES.length} places from the navigational preview. The gazetteer holds the longer record. This reading has no account and no editor tools.
      </p>
      <div className="mt-6">
        <PlaceList places={PLACES} />
      </div>
    </div>
  );
}
