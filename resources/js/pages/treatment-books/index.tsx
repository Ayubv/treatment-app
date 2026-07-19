
import { Link,Head } from "@inertiajs/react";
import React, { useState } from "react";
interface Disease {
    id: number;
    name: string;
    slug: string;
    category: string;
}

interface TreatmentBook {
    id: number;
    medicine_name: string;
    dosage: string;
    duration: string;
    instruction: string;
    disease: Disease;
}

interface Props {
    treatmentBooks: TreatmentBook[];
}

export default function Index({ treatmentBooks }: Props) {
    const [search, setSearch] = useState("");

    const filteredBooks = treatmentBooks.filter((book) => {
        const keyword = search.toLowerCase();

        return (
            book.disease.name.toLowerCase().includes(keyword) ||
            book.medicine_name.toLowerCase().includes(keyword) ||
            (book.dosage ?? "").toLowerCase().includes(keyword) ||
            (book.duration ?? "").toLowerCase().includes(keyword) ||
            (book.instruction ?? "").toLowerCase().includes(keyword)
        );
    });

    return (
        <>

        <Head title="চিকিৎসা নির্দেশিকা"  />


       <div className="mx-auto max-w-7xl space-y-8 p-6">

    {/* Hero Header */}
    <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 shadow-xl">

        <div className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">

            <div>

                <h1 className="text-4xl font-bold tracking-tight text-white">
                    📚 Treatment Books
                </h1>

                <p className="mt-3 max-w-xl text-emerald-100">
                    Manage disease treatment guidelines, medicines, dosage,
                    duration and instructions from one place.
                </p>

            </div>

            <Link
                href="/treatment-books/create"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-emerald-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-emerald-50"
            >
                ➕ Add Treatment
            </Link>

        </div>

    </div>

    {/* Statistics */}
    <div className="grid gap-6 md:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">

            <p className="text-sm font-medium text-slate-500">
                Total Treatments
            </p>

            <h2 className="mt-2 text-4xl font-bold text-emerald-600">
                {filteredBooks.length}
            </h2>

        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">

            <p className="text-sm font-medium text-slate-500">
                Diseases
            </p>

            <h2 className="mt-2 text-4xl font-bold text-blue-600">
                {new Set(filteredBooks.map((b) => b.disease.id)).size}
            </h2>

        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">

            <p className="text-sm font-medium text-slate-500">
                Search Result
            </p>

            <h2 className="mt-2 text-4xl font-bold text-purple-600">
                {filteredBooks.length}
            </h2>

        </div>

    </div>

    {/* Search */}
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="relative">

            <svg
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-5-5m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
            </svg>

            <input
                type="text"
                placeholder="Search disease, medicine, dosage..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-4 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 focus:outline-none"
            />

        </div>

    </div>

    {/* Table */}
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

        <div className="border-b bg-slate-50 px-6 py-4">

            <h2 className="text-lg font-semibold text-slate-800">
                Treatment List
            </h2>

        </div>

        <div className="overflow-x-auto">

            <table className="min-w-full">

                <thead className="bg-slate-100 text-slate-700">

                    <tr>

                        <th className="px-6 py-4 text-left">#</th>

                        <th className="px-6 py-4 text-left">
                            Disease
                        </th>

                        <th className="px-6 py-4 text-left">
                            Medicine
                        </th>

                        <th className="px-6 py-4 text-left">
                            Dosage
                        </th>

                        <th className="px-6 py-4 text-left">
                            Duration
                        </th>

                        <th className="px-6 py-4 text-left">
                            Instruction
                        </th>

                        <th className="px-6 py-4 text-center">
                            Action
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {filteredBooks.length === 0 ? (

                        <tr>

                            <td
                                colSpan={7}
                                className="py-20 text-center"
                            >

                                <div className="space-y-3">

                                    <div className="text-6xl">
                                        📖
                                    </div>

                                    <h3 className="text-xl font-semibold text-slate-700">
                                        No Treatment Books Found
                                    </h3>

                                    <p className="text-slate-500">
                                        Try changing your search or create a new treatment.
                                    </p>

                                </div>

                            </td>

                        </tr>

                    ) : (

                        filteredBooks.map((book, index) => (

                            <tr
                                key={book.id}
                                className="border-b transition duration-300 hover:bg-emerald-50"
                            >

                                <td className="px-6 py-5 font-semibold text-slate-500">
                                    {index + 1}
                                </td>

                                <td className="px-6 py-5">

                                    <h3 className="font-semibold text-slate-800">
                                        {book.disease.name}
                                    </h3>

                                    <span className="mt-2 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                        {book.disease.category}
                                    </span>

                                </td>

                                <td className="px-6 py-5">

                                    <span className="rounded-lg bg-emerald-100 px-3 py-2 font-medium text-emerald-700">
                                        {book.medicine_name}
                                    </span>

                                </td>

                                <td className="px-6 py-5 text-slate-600">
                                    {book.dosage || "-"}
                                </td>

                                <td className="px-6 py-5 text-slate-600">
                                    {book.duration || "-"}
                                </td>

                                <td className="max-w-xs px-6 py-5">

                                    <p className="line-clamp-2 text-sm text-slate-600">
                                        {book.instruction || "-"}
                                    </p>

                                </td>

                                <td className="px-6 py-5">

                                    <div className="flex justify-center gap-3">

                                        <Link
                                            href={`/treatment-books/${book.id}/edit`}
                                            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
                                        >
                                            ✏ Edit
                                        </Link>

                                        <Link
                                            href={`/treatment-books/${book.id}`}
                                            method="delete"
                                            as="button"
                                            onBefore={() =>
                                                confirm("Delete this treatment?")
                                            }
                                            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-red-700"
                                        >
                                            🗑 Delete
                                        </Link>

                                    </div>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    </div>

</div>

</>

    );
}