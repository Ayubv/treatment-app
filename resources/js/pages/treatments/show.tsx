import { Head, Link, usePage } from '@inertiajs/react';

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
    updated_at: string;
};

type PageProps = {
    treatment: Treatment;
};

export default function Show() {
    const { treatment } = usePage<PageProps>().props;

    return (
        <div className="min-h-screen bg-slate-100">
            <Head title="প্রেসক্রিপশন (Prescription)" />
            <div className="mx-auto max-w-6xl p-4 md:p-8">
                {/* HERO HEADER */}
                <div className="mb-8 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-xl">
                    <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold md:text-4xl">
                                খামারির নাম {treatment.name}
                            </h1>

                            <p className="mt-2 text-blue-100">
                                Livestock Disease Diagnosis & Treatment Record
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <Link
                                href={`/treatments/${treatment.id}/edit`}
                                className="rounded-xl bg-green-500 px-5 py-2 font-medium text-white shadow hover:bg-green-600"
                            >
                                ✏️ Edit
                            </Link>

                            <Link
                                href="/treatments"
                                className="rounded-xl bg-white/20 px-5 py-2 font-medium text-white backdrop-blur hover:bg-white/30"
                            >
                                ⬅ Back
                            </Link>
                        </div>
                    </div>
                </div>

                {/* INFORMATION CARDS */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-2xl bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-lg">
                        <p className="text-sm text-gray-500">🐮 প্রাণীর জাত</p>
                        <h3 className="mt-2 text-xl font-bold">
                            {treatment.cattle_breed}
                        </h3>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-lg">
                        <p className="text-sm text-gray-500">📅 বয়স</p>
                        <h3 className="mt-2 text-xl font-bold">
                            {treatment.age} বছর
                        </h3>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-lg">
                        <p className="text-sm text-gray-500">⚖️ ওজন</p>
                        <h3 className="mt-2 text-xl font-bold">
                            {treatment.weight} কেজি
                        </h3>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-lg">
                        <p className="text-sm text-gray-500">🌡️ তাপমাত্রা</p>
                        <h3 className="mt-2 text-xl font-bold">
                            {treatment.temperature}°C
                        </h3>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-lg">
                        <p className="text-sm text-gray-500">👤 লিঙ্গ</p>
                        <h3 className="mt-2 text-xl font-bold">
                            {treatment.gender === 'male'
                                ? 'পুরুষ'
                                : treatment.gender === 'female'
                                  ? 'স্ত্রী'
                                  : treatment.gender}
                        </h3>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-lg">
                        <p className="text-sm text-gray-500">🦠 রোগ</p>
                        <h3 className="mt-2 text-xl font-bold">
                            {treatment.disease_name}
                        </h3>
                    </div>
                </div>

                {/* SYMPTOMS */}
                <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-xl font-bold text-blue-700">
                        📋 রোগের লক্ষণ
                    </h2>

                    <div className="flex flex-wrap gap-2">
                        {treatment.symptom ? (
                            treatment.symptom.split(',').map((item, index) => (
                                <span
                                    key={index}
                                    className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700"
                                >
                                    {item.trim()}
                                </span>
                            ))
                        ) : (
                            <p className="text-slate-500">
                                কোন লক্ষণ পাওয়া যায়নি
                            </p>
                        )}
                    </div>
                </div>

                {/* DOSAGE */}
                <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-xl font-bold text-purple-700">
                        💊 চিকিৎসা ও ওষুধের মাত্রা
                    </h2>

                    <div className="space-y-3">
                        {treatment.treatment_dosage ? (
                            treatment.treatment_dosage
                                .split('\n')
                                .map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 rounded-xl bg-purple-50 p-4"
                                    >
                                        <span>💊</span>
                                        <span>{item}</span>
                                    </div>
                                ))
                        ) : (
                            <p className="text-slate-500">
                                কোন চিকিৎসা তথ্য পাওয়া যায়নি
                            </p>
                        )}
                    </div>
                </div>

                {/* DISEASE TYPE */}
                <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-xl font-bold text-green-700">
                        🧾 রোগের ধরন
                    </h2>

                    <span className="inline-flex rounded-full bg-green-100 px-4 py-2 font-medium text-green-800">
                        {treatment.disease_description}
                    </span>
                </div>

                <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-xl font-bold text-slate-700">
                        📅 রেকর্ড তথ্য
                    </h2>

                    <div className="space-y-2">
                        <p className="text-slate-600">
                            Created:{' '}
                            {new Date(treatment.created_at).toLocaleDateString(
                                'en-GB',
                            )}
                        </p>
                    </div>
                </div>

                <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-center">
                    <h3 className="font-semibold text-white">
                        Livestock Treatment Management System
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                        Veterinary Disease Diagnosis, Symptoms & Treatment
                        Information
                    </p>

                    <p className="mt-3 text-xs text-slate-500">
                        © 2026 All Rights Reserved
                    </p>
                </div>
            </div>
        </div>
    );
}
