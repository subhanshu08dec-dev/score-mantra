import { notFound } from "next/navigation";
import { sampleCatalog } from "@/lib/catalog";
import { publicFileUrl } from "@/lib/data";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { BookForm } from "../../BookForm";
import type { BookInput } from "../../actions";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ template?: string }> };

const blank: BookInput = {
  slug: "",
  title: "",
  subject: "",
  klass: "class-10",
  streams: [],
  kind: "notes",
  price: 99,
  mrp: 99,
  description: "",
  chapters: [],
  cover_path: null,
  preview_path: null,
  pdf_path: null,
  tone: "blue",
  published: false,
  sort: 100,
};

export default async function EditBook({ params, searchParams }: Props) {
  const { id } = await params;
  const { template } = await searchParams;
  if (!hasAdminKey()) return <p className="text-muted">Add the secret key to manage books.</p>;
  if (id === "new") {
    const t = template ? sampleCatalog.books.find((b) => b.slug === template) : undefined;
    const initial: BookInput = t
      ? {
          ...blank,
          slug: t.slug,
          title: t.kind === "sample-paper" ? `Score Mantra ${t.subject} Sample Papers` : t.title,
          subject: t.subject,
          klass: t.klass,
          streams: t.streams ?? [],
          kind: t.kind,
          price: t.price > 0 ? t.price : 49,
          mrp: t.price > 0 ? t.price : 49,
          tone: t.tone,
          description:
            t.kind === "sample-paper"
              ? `Exam-pattern sample papers for ${t.klass === "class-10" ? "Class 10" : "Class 12"} ${t.subject} with solutions.`
              : "Concepts + exam-oriented notes, 100% NCERT based, revision format in Hinglish, with chapter-wise cheat sheets.",
        }
      : blank;
    return <BookForm initial={initial} />;
  }

  const { data } = await createAdminClient().from("books").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const initial: BookInput = {
    id: data.id,
    slug: data.slug,
    title: data.title,
    subject: data.subject,
    klass: data.klass,
    streams: data.streams ?? [],
    kind: data.kind,
    price: data.price,
    mrp: data.mrp,
    description: data.description ?? "",
    chapters: data.chapters ?? [],
    cover_path: data.cover_path,
    preview_path: data.preview_path,
    pdf_path: data.pdf_path,
    tone: data.tone,
    published: data.published,
    sort: data.sort,
  };
  return (
    <BookForm
      initial={initial}
      coverUrl={publicFileUrl("covers", data.cover_path)}
      previewUrl={publicFileUrl("previews", data.preview_path)}
    />
  );
}
