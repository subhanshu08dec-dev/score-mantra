import { notFound } from "next/navigation";
import { publicFileUrl } from "@/lib/data";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { BookForm } from "../../BookForm";
import type { BookInput } from "../../actions";

type Props = { params: Promise<{ id: string }> };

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

export default async function EditBook({ params }: Props) {
  const { id } = await params;
  if (!hasAdminKey()) return <p className="text-muted">Add the secret key to manage books.</p>;
  if (id === "new") return <BookForm initial={blank} />;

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
