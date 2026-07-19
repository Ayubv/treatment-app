import { Head, Link, usePage } from "@inertiajs/react";

type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  created_at: string;
};

type PageProps = {
  categories: {
    data: Category[];
    links: any;
    meta: any;
  };
};

export default function CategoriesIndex() {
  const { categories } = usePage<PageProps>().props;

  return (
    <div className="p-4 md:p-8">
      <Head title="ক্যাটাগরিসমূহ" />
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Categories</h1>
        <Link
          href="/categories/create"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Create Category
        </Link>
      </div>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="p-4">Color</th>
              <th className="p-4">Name</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Description</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.data.length > 0 ? (
              categories.data.map((category: Category) => (
                <tr
                  key={category.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4">
                    <div
                      className="w-8 h-8 rounded border border-gray-300"
                      style={{ backgroundColor: category.color }}
                      title={category.color}
                    />
                  </td>

                  <td className="p-4 font-medium text-gray-900">
                    {category.name}
                  </td>

                  <td className="p-4 text-gray-600">
                    <code className="bg-gray-100 px-2 py-1 rounded text-xs">
                      {category.slug}
                    </code>
                  </td>

                  <td className="p-4 text-gray-600 max-w-xs truncate">
                    {category.description || "—"}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <Link
                        href={`/categories/${category.id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium transition"
                      >
                        View
                      </Link>
                      <Link
                        href={`/categories/${category.id}/edit`}
                        className="text-amber-600 hover:text-amber-800 font-medium transition"
                      >
                        Edit
                      </Link>
                      <form
                        method="POST"
                        action={`/categories/${category.id}`}
                        onSubmit={(e) => {
                          if (
                            !confirm(
                              "Are you sure you want to delete this category?"
                            )
                          ) {
                            e.preventDefault();
                          }
                        }}
                        className="inline"
                      >
                        <input type="hidden" name="_method" value="DELETE" />
                        <button
                          type="submit"
                          className="text-red-600 hover:text-red-800 font-medium transition"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  No categories found. Create one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {categories.links && (
        <div className="mt-6 flex justify-center gap-2">
          {categories.links.map((link: any, idx: number) => (
            <Link
              key={idx}
              href={link.url || "#"}
              className={`px-3 py-2 rounded border ${
                link.active
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              } transition ${!link.url ? "opacity-50 cursor-not-allowed" : ""}`}
              dangerouslySetInnerHTML={{ __html: link.label }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
