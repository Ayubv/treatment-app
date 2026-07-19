import { usePage, Link, Head } from '@inertiajs/react';
import { useState } from 'react';

import  DiseaseController from '@/actions/App/Http/Controllers/DiseaseController';


export default function Index() {
    const { diseases } = usePage().props as any;
    const [search, setSearch] = useState('');

    const filtered = diseases.data.filter((item: any) =>
        item.attributes.name.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-6">
            <Head title="Disease Library" />
            {/* Header */}
            <div className="mb-10">
    {/* Heading */}
    <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-green-700">
            🐄 Livestock Disease Library
        </h1>

        <p className="mt-2 text-gray-500">
            Explore symptoms, causes & treatments easily
        </p>
    </div>

    {/* Search + Create Button */}
    <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-4 md:flex-row">

        {/* Search */}
        <div className="w-full md:max-w-md">
            <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="🔍 Search disease..."
                className="w-full rounded-full border border-gray-200 bg-white px-5 py-3 shadow-sm outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-200"
            />
        </div>

        {/* Create Disease Button */}
        <Link
           href={DiseaseController.create()}

            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
        >
            <span className="text-lg">➕</span>
            Create Disease
        </Link>

    </div>

    {/* Total */}
    <p className="mt-4 text-center text-sm text-gray-500">
        Total:
        <span className="ml-1 font-semibold text-green-700">
            {filtered.length}
        </span>{" "}
        diseases
    </p>
</div>

         {/* Disease Table */}
<div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
    <div className="overflow-x-auto">
        <table className="min-w-full">
            <thead className="bg-gradient-to-r from-green-600 to-emerald-700 text-white">
                <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">
                        #
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                        Disease Name
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                        Category
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                        Causes
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold">
                        Advice
                    </th>

                    <th className="px-6 py-4 text-center text-sm font-semibold">
                        Action
                    </th>
                </tr>
            </thead>

            <tbody>
                {filtered.length > 0 ? (
                    filtered.map((item: any, index: number) => (
                        <tr
                            key={item.id}
                            className="border-b transition hover:bg-green-50"
                        >
                            <td className="px-6 py-4 font-semibold text-gray-600">
                                {index + 1}
                            </td>

                            <td className="px-6 py-4">
                                <div className="font-semibold text-gray-800">
                                    {item.attributes.name}
                                </div>
                            </td>

                            <td className="px-6 py-4">
                                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                    {item.attributes.category || "General"}
                                </span>
                            </td>

                            <td className="max-w-xs px-6 py-4">
                                <p className="line-clamp-2 text-sm text-gray-600">
                                    {item.attributes.causes || "-"}
                                </p>
                            </td>

                            <td className="max-w-xs px-6 py-4">
                                <p className="line-clamp-2 text-sm text-blue-600">
                                    {item.attributes.advice || "-"}
                                </p>
                            </td>

                            <td className="px-6 py-4">
                                <div className="flex items-center justify-center gap-2">
                                    <Link
                                        href={`/diseases/${item.attributes.slug}`}
                                        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                                    >
                                        View
                                    </Link>

                                    <Link
                                        href={`/diseases/${item.id}/edit`}
                                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                                    >
                                        Edit
                                    </Link>

                                    <button
                                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td
                            colSpan={6}
                            className="py-16 text-center text-gray-500"
                        >
                            No diseases found 😢
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    </div>
</div>
        </div>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Disease Library',
            href: DiseaseController.index,
        },
    ],
};
