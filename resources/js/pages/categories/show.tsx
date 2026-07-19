import { Head, Link, usePage } from "@inertiajs/react";

type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  created_at: string;
  updated_at: string;
};

type PageProps = {
  category: Category;
};

export default function CategoriesShow() {
  const { category } = usePage<PageProps>().props;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      <Head title="ক্যাটাগরিসমূহ" />
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
        <p className="text-gray-600">Category Details</p>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Header */}
        <div
          className="h-24 sm:h-32"
          style={{ backgroundColor: category.color }}
        />

        <div className="p-6">
          {/* Category Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Name
              </label>
              <p className="text-lg font-semibold">{category.name}</p>
            </div>

            {/* Slug */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Slug
              </label>
              <code className="bg-gray-100 px-3 py-2 rounded text-sm">
                {category.slug}
              </code>
            </div>

            {/* Color */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Color
              </label>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded border border-gray-300"
                  style={{ backgroundColor: category.color }}
                />
                <code className="bg-gray-100 px-3 py-2 rounded text-sm">
                  {category.color}
                </code>
              </div>
            </div>

            {/* Created Date */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Created
              </label>
              <p className="text-sm text-gray-700">
                {formatDate(category.created_at)}
              </p>
            </div>
          </div>

          {/* Description */}
          {category.description && (
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Description
              </label>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {category.description}
              </p>
            </div>
          )}

          {/* Last Updated */}
          <div className="mb-8 p-4 bg-gray-50 rounded border border-gray-200">
            <p className="text-xs text-gray-600">
              Last updated: {formatDate(category.updated_at)}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-6 border-t">
            <Link
              href={`/categories/${category.id}/edit`}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
            >
              Edit
            </Link>

            <form
              method="POST"
              action={`/categories/${category.id}`}
              onSubmit={(e) => {
                if (
                  !confirm(
                    "Are you sure you want to delete this category? This action cannot be undone."
                  )
                ) {
                  e.preventDefault();
                }
              }}
              className="inline"
            >
              <input type="hidden" name="_method" value="DELETE" />
              <input type="hidden" name="_token" />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition"
              >
                Delete
              </button>
            </form>

            <Link
              href="/categories"
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg transition ml-auto"
            >
              Back to Categories
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
