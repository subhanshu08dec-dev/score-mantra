import type { Metadata } from "next";
import { CatalogSection, PageHero } from "@/components/CatalogGrid";
import { getCatalog } from "@/lib/data";

export const revalidate = 300;
export const metadata: Metadata = { title: "Sample Papers", description: "Exam-pattern sample papers for Class 10 and Class 12." };

export default async function SamplePapersPage() {
  const { books } = await getCatalog();
  const papers = books.filter((b) => b.kind === "sample-paper");
  return (
    <>
      <PageHero
        eyebrow="Practice"
        title="Sample"
        accent="Papers"
        text="Practise in the real board-exam pattern before the big day."
        links={[
          { href: "#class-10", label: "Class 10" },
          { href: "#class-12", label: "Class 12" },
        ]}
      />
      <div className="mx-auto max-w-6xl space-y-20 px-5 py-12 sm:px-8 sm:py-16">
        <CatalogSection id="class-10" title="Class 10" items={papers.filter((b) => b.klass === "class-10")} />
        <CatalogSection id="class-12" title="Class 12" items={papers.filter((b) => b.klass === "class-12")} />
      </div>
    </>
  );
}
