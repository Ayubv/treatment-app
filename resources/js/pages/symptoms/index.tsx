import { Head, Link } from '@inertiajs/react';
import { Plus, Pencil } from 'lucide-react';
import { useState } from 'react';
import SymptomController from '@/actions/App/Http/Controllers/SymptomController';

//import diseases from '../diseases';

type Disease = {
    id: number;
    name: string;
    category: string;
};

type Symptom = {
    id: number;
    symptom: string;
    disease: Disease;
};

interface Props {
    symptoms: Symptom[];
    diseases: Disease[];
}

export default function Index({ symptoms, diseases }: Props) {
    const [search, setSearch] = useState('');

    const filteredDiseases = diseases.filter((disease) => {
        const keyword = search.toLowerCase().trim();

        return (
            disease.name.toLowerCase().includes(keyword) ||
            disease.category.toLowerCase().includes(keyword)
        );
    });

    return (
        <>
            <Head title="Symptoms" />

            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    {/* Hero */}

                    <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 shadow-xl">
                        <div className="flex flex-col justify-between gap-8 p-8 lg:flex-row lg:items-center">
                            <div>
                                <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
                                    Disease Management
                                </span>

                                <h1 className="mt-4 text-4xl font-bold text-white">
                                    Symptoms
                                </h1>

                                <p className="mt-2 max-w-2xl text-emerald-100">
                                    Manage disease symptoms, update records, and
                                    organize symptom information efficiently.
                                </p>
                            </div>

                            <Link
                                href="/symptoms/create"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-emerald-700 shadow-lg transition hover:-translate-y-1 hover:bg-slate-100"
                            >
                                <Plus className="h-5 w-5" />
                                Create Symptom
                            </Link>
                        </div>
                    </div>

                    {/* Stats */}

                    <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                        <div className="rounded-2xl border bg-white p-6 shadow-sm">
                            <p className="text-sm text-slate-500">
                                Total Symptoms
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                                {filteredDiseases.length === 0
                                    ? 'No'
                                    : filteredDiseases.length}
                            </h2>
                        </div>

                        <div className="rounded-2xl border bg-white p-6 shadow-sm">
                            <p className="text-sm text-slate-500">
                                Disease Records
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-blue-600">
                                {
                                    new Set(
                                        filteredDiseases.map(
                                            (disease) => disease.id,
                                        ),
                                    ).size
                                }
                            </h2>
                        </div>

                        <div className="rounded-2xl border bg-white p-6 shadow-sm">
                            <p className="text-sm text-slate-500">Status</p>

                            <span className="mt-3 inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                                Active
                            </span>
                        </div>
                    </div>

                    {/* Search */}

                    <div className="mb-6 rounded-2xl border bg-white p-5 shadow-sm">
                        <div className="relative">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="🔍 Search by disease name or category..."
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Table */}

                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead className="bg-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                            #
                                        </th>

                                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                            Disease
                                        </th>

                                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                            Symptom
                                        </th>

                                        <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredDiseases.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={4}
                                                className="py-16 text-center"
                                            >
                                                <div className="flex flex-col items-center">
                                                    <div className="mb-4 text-6xl">
                                                        📋
                                                    </div>

                                                    <h3 className="text-lg font-semibold text-slate-700">
                                                        No Symptoms Found
                                                    </h3>

                                                    <p className="mt-2 text-sm text-slate-500">
                                                        Create your first
                                                        symptom to get started.
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        symptoms.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className="border-t transition hover:bg-emerald-50"
                                            >
                                                <td className="px-6 py-5">
                                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-700">
                                                        {index + 1}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                                                        {item.disease.name}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <div className="max-w-md text-sm leading-6 text-slate-700">
                                                        {item.symptom}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <div className="flex justify-center gap-3">
                                                        <Link
                                                            href={`/symptoms/${item.id}/edit`}
                                                            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-amber-600"
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                            Edit
                                                        </Link>

                                                        <button className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-red-700">
                                                            Delete
                                                        </button>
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
            </div>
        </>
    );
}
Index.layout = {
    breadcrumbs: [
        {
            title: 'Create Symptoms',
            href: SymptomController.index,
        },
    ],
};
