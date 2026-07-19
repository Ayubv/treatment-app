import { Head, Link, usePage } from "@inertiajs/react";
import { useState } from "react";

type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  color: string;
};

type PageProps = {
  category: Category;
};

export default function CategoriesEdit() {
  const { category } = usePage<PageProps>().props;

  const [formData, setFormData] = useState({
    name: category.name,
    slug: category.slug,
    description: category.description || "",
    color: category.color,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <Head title="ক্যাটাগরিসমূহ" />
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Edit Category</h1>
        <p className="text-gray-600">Update category information</p>
      </div>

      <form
        method="POST"
        action={`/categories/${category.id}`}
        className="bg-white rounded-lg shadow p-6"
      >
        <input type="hidden" name="_method" value="PATCH" />
        <input type="hidden" name="_token" />

        {/* Name Field */}
        <div className="mb-6">
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Category Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Slug Field */}
        <div className="mb-6">
          <label htmlFor="slug" className="block text-sm font-medium mb-2">
            Slug *
          </label>
          <input
            type="text"
            id="slug"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <p className="text-gray-500 text-sm mt-1">Must be unique</p>
        </div>

        {/* Description Field */}
        <div className="mb-6">
          <label htmlFor="description" className="block text-sm font-medium mb-2">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Color Field */}
        <div className="mb-6">
          <label htmlFor="color" className="block text-sm font-medium mb-2">
            Color *
          </label>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <input
                type="color"
                id="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                required
              />
            </div>
            <div
              className="w-16 h-12 rounded border border-gray-300"
              style={{ backgroundColor: formData.color }}
            />
            <span className="text-gray-600 font-mono">{formData.color}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-6 border-t">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Update Category
          </button>
          <Link
            href={`/categories/${category.id}`}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg transition"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
