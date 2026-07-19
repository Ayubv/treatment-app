import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

export default function CategoriesCreate() {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    color: "#3B82F6",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setFormData((prev) => ({
      ...prev,
      name: newName,
      slug: generateSlug(newName),
    }));
  };

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <Head title="ক্যাটাগরিসমূহ" />
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Create Category</h1>
        <p className="text-gray-600">Add a new category to your system</p>
      </div>

      <form
        method="POST"
        action="/categories"
        className="bg-white rounded-lg shadow p-6"
      >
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
            onChange={handleNameChange}
            placeholder="e.g., Electronics"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <p className="text-gray-500 text-sm mt-1">Enter the category name</p>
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
            placeholder="e.g., electronics"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <p className="text-gray-500 text-sm mt-1">
            Auto-generated from name, but you can customize it
          </p>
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
            placeholder="Optional description for this category"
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
            Create Category
          </button>
          <Link
            href="/categories"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg transition"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
