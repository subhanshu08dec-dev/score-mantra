import type { Metadata } from "next";
import { CatalogSection, PageHero } from "@/components/CatalogGrid";
import { getCatalog } from "@/lib/data";
import { isNcertDecoded } from "@/lib/catalog";

export const revalidate = 300;
export const metadata: Metadata = { title: "All E-Books", description: "Score Mantra notes for Class 10 and Class 12." };

export default async function AllBooksPage() {
  const { books } = await getCatalog();
  const notes = books.filter((b) => b.kind === "notes" && !isNcertDecoded(b));
  const c10 = notes.filter((b) => b.klass === "class-10");
  const c12 = notes.filter((b) => b.klass === "class-12");
  return (
    <>
      <PageHero
        eyebrow="Notes"
        title="All"
        accent="E-Books"
        text="Chapter-wise, exam-oriented notes, 100% NCERT based, with easy Hinglish revision."
        links={[
          { href: "/class/class-10", label: "Class 10" },
          { href: "/class/class-12?stream=science", label: "Class 12 PCB" },
          { href: "/class/class-12?stream=science", label: "Class 12 PCM" },
          { href: "/class/class-12?stream=commerce", label: "Class 12 Commerce" },
          { href: "/ncert-decoded", label: "NCERT Decoded", gold: true },
        ]}
      />
      <div className="mx-auto max-w-6xl space-y-20 px-5 py-12 sm:px-8 sm:py-16">
        <CatalogSection id="class-10" title="Class 10" sub="Maths · Science · SST" items={c10} />
        <CatalogSection id="class-12-pcb" title="Class 12 · PCB" sub="Physics · Chemistry · Biology" items={c12.filter((b) => b.streams?.includes("pcb"))} />
        <CatalogSection id="class-12-pcm" title="Class 12 · PCM" sub="Physics · Chemistry · Mathematics" items={c12.filter((b) => b.streams?.includes("pcm"))} />
        <CatalogSection id="class-12-commerce" title="Class 12 · Commerce" sub="Accounts · BST · Economics" items={c12.filter((b) => b.streams?.includes("commerce"))} />
      </div>
    </>
  );
}
