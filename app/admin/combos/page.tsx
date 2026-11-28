import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { ComboForm } from "../ComboForm";

export default async function AdminCombos() {
  if (!hasAdminKey()) return <p className="text-muted">Add the secret key to manage combos.</p>;
  const admin = createAdminClient();
  const [{ data: combos }, { data: books }] = await Promise.all([
    admin.from("bundles").select("id, slug, title, klass, book_slugs, price, published").order("created_at"),
    admin.from("books").select("slug, title, klass, price").eq("kind", "notes").order("klass").order("sort"),
  ]);
  const bookList = (books ?? []).map((b) => ({
    slug: b.slug as string,
    title: b.title as string,
    klass: b.klass as string,
    price: b.price as number,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold">Combos</h2>
        <p className="text-sm text-muted">
          When a student has all books of a combo in the cart, the combo price is applied automatically.
        </p>
      </div>
      {(combos ?? []).map((c) => (
        <ComboForm
          key={c.id as string}
          books={bookList}
          initial={{
            id: c.id as string,
            slug: c.slug as string,
            title: c.title as string,
            klass: c.klass as string,
            book_slugs: (c.book_slugs as string[]) ?? [],
            price: c.price as number,
            published: c.published as boolean,
          }}
        />
      ))}
      <ComboForm
        books={bookList}
        initial={{ slug: "", title: "", klass: "class-10", book_slugs: [], price: 199, published: true }}
      />
    </div>
  );
}
