import type { Metadata } from "next";
import { BundleOffer } from "@/components/BundleOffer";
import { PageHero } from "@/components/CatalogGrid";
import { Button } from "@/components/ui";
import { getCatalog } from "@/lib/data";

export const revalidate = 300;
export const metadata: Metadata = { title: "Combos & Bundles", description: "Save more with Score Mantra combos." };

export default async function BundlesPage() {
  const catalog = await getCatalog();
  return (
    <>
      <PageHero
        eyebrow="Save more"
        title="Combos &"
        accent="Bundles"
        text="Get all the books you need together for less. The combo price applies automatically in your cart."
      />
      <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        {catalog.bundles.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-muted">New combos are coming soon.</p>
            <Button href="/books" className="mt-6">
              Browse all e-books
            </Button>
          </div>
        ) : (
          catalog.bundles.map((b) => <BundleOffer key={b.slug} bundle={b} catalog={catalog} />)
        )}
      </div>
    </>
  );
}
