import { Page } from "@/components/Page";
import { ProvinceBoard } from "@/components/ProvinceBoard";

export default function DistrictsPage() {
  return (
    <Page>
      <h1 className="font-serif text-4xl md:text-5xl">The 25 districts</h1>
      <p className="mt-2 mb-6 max-w-xl text-muted-foreground">
        North at the top, the coast along the sides. Open a district to see the places pinned there.
      </p>
      <ProvinceBoard />
    </Page>
  );
}
