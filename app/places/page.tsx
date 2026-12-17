import { Page } from "@/components/Page";
import { PlaceFinder } from "@/components/PlaceFinder";

export default function PlacesPage() {
  return (
    <Page>
      <h1 className="font-serif text-4xl md:text-5xl">All places</h1>
      <p className="mt-2 mb-6 max-w-xl text-muted-foreground">
        Pick how you are getting there and the list reorders itself: what you can reach first, what to turn around from last.
      </p>
      <PlaceFinder />
    </Page>
  );
}
