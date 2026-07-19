
import { Head, Link, router, usePage } from '@inertiajs/react';

import TreatmentController, { create } from '@/actions/App/Http/Controllers/TreatmentController';

type Treatment = {
    id: number;
    name: string;
    age: number;
    disease_name: string;
    treatment_dosage: string;
    temperature: number;
    gender: string;
    disease_description: string;
    cattle_breed: string;
    symptom: string;
    weight: number;
    created_at: string;
};

type PageProps = {
    treatments: {
        data: Treatment[];
        links: any;
    };
};

export default function Index() {
    const timeAgo = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();

        const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        const intervals = [
            { label: 'year', seconds: 31536000 },
            { label: 'month', seconds: 2592000 },
            { label: 'week', seconds: 604800 },
            { label: 'day', seconds: 86400 },
            { label: 'hour', seconds: 3600 },
            { label: 'minute', seconds: 60 },
        ];

        const rtf = new Intl.RelativeTimeFormat('en', {
            numeric: 'auto',
        });

        for (const interval of intervals) {
            const count = Math.floor(seconds / interval.seconds);

            if (count >= 1) {
                return rtf.format(
                    -count,
                    interval.label as Intl.RelativeTimeFormatUnit,
                );
            }
        }

        return 'just now';
    };

    const { treatments } = usePage<PageProps>().props;

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this treatment?')) {
            router.delete(`/treatments/${id}`);
        }
    };

    return (
        <>
        <Head title="প্রেসক্রিপশন" />
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6 md:p-10">
            {/* HEADER */}
            <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                         প্রেসক্রিপশন (Prescription) Records
                    </h1>
                    <p className="text-gray-500">
                        Manage disease diagnosis & treatments
                    </p>
                </div>

                <Link
                    href={create.url()}
                    className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition hover:scale-105 hover:bg-blue-700"
                >
                    + প্রেসক্রিপশন
                </Link>
            </div>

            {/* TABLE CARD */}
            <div className="overflow-hidden rounded-2xl border bg-white shadow-xl">
                <div className="overflow-x-auto">
                  
                   
                    <table className="min-w-full text-left text-sm">
                        {/* HEADER */}
                        <thead className="bg-gray-100 text-xs tracking-wider text-gray-700 uppercase">
                            <tr>
                                <th className="p-4">নাম (Name)</th>
                                <th className="p-4">বয়স (Age)</th>
                                <th className="p-4">রোগের নাম</th>
                                <th className="p-4">চিকিৎসা ও ওষুধের মাত্রা</th>
                                <th className="p-4">তাপমাত্রা (Temp)</th>
                                <th className="p-4">লিঙ্গ (Gender)</th>
                                <th className="p-4">
                                    রোগের ধরন (Disease Type)
                                </th>
                                <th className="p-4">জাত (Breed)</th>
                                <th className="p-4">রোগের লক্ষণ</th>
                                <th className="p-4">ওজন (Weight)</th>
                                <th className="p-4">তারিখ (Date)</th>
                                <th className="p-4 text-center">
                                    অ্যাকশন (Actions)
                                </th>
                            </tr>
                        </thead>

                       

                        {/* BODY */}
                        <tbody>
                            {treatments.data.map((treatment) => (
                                <tr
                                    key={treatment.id}
                                    className="border-b transition hover:bg-blue-50"
                                >
                                    <td className="p-4 font-semibold text-gray-800">
                                        {treatment.name}
                                    </td>

                                    <td className="p-4">{treatment.age}</td>

                                    <td className="p-4 font-medium text-blue-700">
                                        {treatment.disease_name}
                                    </td>

                                    <td className="p-4">
                                        <div className="rounded-lg bg-gray-50 p-2 text-xs whitespace-pre-line text-gray-700">
                                            {treatment.treatment_dosage}
                                        </div>
                                    </td>

                                    <td className="p-4">
                                        <span className="rounded-md bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">
                                            {Math.round(treatment.temperature)}
                                            °C
                                        </span>
                                    </td>

                                    <td className="p-4">
                                        <span
                                            className={`rounded-md px-2 py-1 text-xs font-semibold ${
                                                treatment.gender === 'male'
                                                    ? 'bg-blue-100 text-blue-700'
                                                    : treatment.gender ===
                                                        'female'
                                                      ? 'bg-pink-100 text-pink-700'
                                                      : 'bg-gray-100 text-gray-700'
                                            }`}
                                        >
                                            {treatment.gender === 'male'
                                                ? 'পুরুষ'
                                                : treatment.gender === 'female'
                                                  ? 'স্ত্রী'
                                                  : treatment.gender}
                                        </span>
                                    </td>

                                    <td className="p-4">
                                        <span className="rounded-md bg-green-100 px-2 py-1 text-xs text-green-700">
                                            {treatment.disease_description}
                                        </span>
                                    </td>

                                    <td className="p-4">
                                        {treatment.cattle_breed}
                                    </td>

                                    <td className="rounded-lg bg-gray-50 p-2 text-xs whitespace-pre-line text-gray-700">
                                        {treatment.symptom}
                                    </td>

                                    <td className="p-4">
                                        {treatment.weight} kg
                                    </td>

                                    <td className="p-4">
                                        {timeAgo(treatment.created_at)}
                                    </td>

                                    {/* ACTIONS */}
                                    <td className="p-4">
                                        <div className="flex justify-center gap-3">
                                            <Link
                                                href={`/treatments/${treatment.id}`}
                                                className="text-blue-600 hover:underline"
                                            >
                                                View
                                            </Link>

                                            <Link
                                                href={`/treatments/${treatment.id}/edit`}
                                                className="text-green-600 hover:underline"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(treatment.id)
                                                }
                                                className="text-red-600 hover:underline"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* EMPTY STATE */}
            {treatments.data.length === 0 && (
                <div className="mt-10 text-center">
                    <div className="text-lg text-gray-500">
                        No treatments found 🐄
                    </div>

                    <Link
                        href="/treatments/create"
                        className="mt-3 inline-block text-blue-600 hover:underline"
                    >
                        Create your first treatment
                    </Link>
                </div>
            )}
        </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'প্রেসক্রিপশন (Prescription)',
            href: TreatmentController.index,
        },
    ],
};
