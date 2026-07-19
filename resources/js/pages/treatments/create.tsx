import { useForm, Link, Head } from '@inertiajs/react';

import { useState } from 'react';
import TreatmentController from '@/actions/App/Http/Controllers/TreatmentController';

type Disease = {
    id: number;
    name: string;
    slug: string;
    category: string;
    causes?: string;
    advice?: string;
};

type Props = {
    diseases: Disease[];
};

type Symptom = {
    id: number;
    symptom: string;
};

export default function Create({ diseases }: Props) {
    //console.log('DISEASES:', diseases);

    const [selectedDisease, setSelectedDisease] = useState('');
    const [customDisease, setCustomDisease] = useState('');
    const [loadingSymptoms, setLoadingSymptoms] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        user_id: '',
        name: '',
        age: '',
        cattle_breed: '',
        weight: '',
        gender: '',
        disease_name: '',
        symptom: '',
        treatment_dosage: '',
        temperature: '',
        disease_description: '',
        causes: '',
        advice: '',
    });

    const fetchSymptoms = async (slug: string) => {
        try {
            setLoadingSymptoms(true);

            const res = await fetch(`/api/diseases/${slug}/symptoms`);
            const json = await res.json();

            if (json.data && Array.isArray(json.data)) {
                const symptomsText = json.data
                    .map((item: Symptom) => item.symptom)
                    .join(', ');

                setData('symptom', symptomsText);
            } else {
                setData('symptom', '');
            }
        } catch (error) {
            console.error(error);
            setData('symptom', '');
        } finally {
            setLoadingSymptoms(false);
        }
    };

    const fetchTreatment = async (slug: string) => {
        try {
            const res = await fetch(`/api/diseases/${slug}/treatment-books`);
            const json = await res.json();

            if (json.data && json.data.length > 0) {
                const treatmentText = json.data
                    .map(
                        (t: any) =>
                            `${t.medicine_name} - ${t.dosage} (${t.duration})`,
                    )
                    .join('\n');

                setData('treatment_dosage', treatmentText);
            } else {
                setData('treatment_dosage', '');
            }
        } catch (err) {
            console.error(err);
            setData('treatment_dosage', '');
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        const finalDisease =
            selectedDisease === 'other' ? customDisease : selectedDisease;

        setData('disease_name', finalDisease);

        post('/treatments', {
            onSuccess: () => {
                reset();
                setSelectedDisease('');
                setCustomDisease('');
            },
        });
    };

    const canSelectAge = data.name.trim() !== '';

    const canSelectBreed = canSelectAge && data.age.trim() !== '';

    const canSelectWeight = canSelectBreed && data.cattle_breed.trim() !== '';

    const canSelectGender = canSelectWeight && data.weight.trim() !== '';

    const canSelectTemperature = canSelectGender && data.gender.trim() !== '';

    // const canSelectDiseases =
    //     canSelectGender && data.gender.trim() !== '';

    return (
        <>
            <Head title="প্রেসক্রিপশন তৈরি করুন" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 px-4 py-10">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        {/* LEFT - BACK BUTTON */}
                        <div className="flex justify-start">
                            <Link
                                href={TreatmentController.index()}
                                className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2 shadow-sm transition hover:bg-gray-50"
                            >
                                ⬅️ <span className="font-medium">Back</span>
                            </Link>
                        </div>

                        {/* CENTER - TITLE */}
                        <div className="flex-1 text-center">
                            <h1 className="text-2xl leading-tight font-bold text-gray-800 md:text-4xl">
                                🐄 গবাদিপশুর চিকিৎসা ব্যবস্থাপনা
                            </h1>

                            <p className="mt-1 text-xs text-gray-500 md:mt-2 md:text-sm">
                                রোগ নির্ণয় → লক্ষণ শনাক্তকরণ → চিকিৎসা
                                পরিকল্পনা
                            </p>
                        </div>

                        {/* RIGHT - BALANCE SPACE (hidden on mobile) */}
                        <div className="hidden w-[100px] md:block" />
                    </div>

                    {/* CARD */}
                    <form
                        onSubmit={submit}
                        className="space-y-6 rounded-3xl border bg-white/80 p-8 shadow-xl backdrop-blur-md"
                    >
                        {/* SECTION 1 */}
                        <div>
                            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                                {/* ICON */}
                                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-600">
                                    🐮
                                </span>

                                {/* TITLE */}
                                <span className="relative">
                                    প্রাণীর তথ্য
                                    <span className="absolute -bottom-1 left-0 h-[2px] w-12 rounded-full bg-gradient-to-r from-amber-400 to-amber-600"></span>
                                </span>
                            </h2>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <input
                                    className="input"
                                    placeholder="খামারির নাম"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                />

                                <input
                                    disabled={!canSelectAge}
                                    className="input"
                                    placeholder="প্রাণীর বয়স"
                                    type="number"
                                    value={data.age}
                                    onChange={(e) =>
                                        setData('age', e.target.value)
                                    }
                                />

                                <select
                                    disabled={!canSelectBreed}
                                    className="input"
                                    value={data.cattle_breed}
                                    onChange={(e) =>
                                        setData('cattle_breed', e.target.value)
                                    }
                                >
                                    <option value="">
                                        প্রাণীর জাত নির্বাচন করুন
                                    </option>

                                    <optgroup label="🐄 গরুর জাত">
                                        <option value="দেশি গরু">
                                            দেশি গরু
                                        </option>
                                        <option value="ক্রস ব্রিড">
                                            ক্রস ব্রিড
                                        </option>
                                        <option value="হলস্টেইন ফ্রিজিয়ান">
                                            হলস্টেইন ফ্রিজিয়ান
                                        </option>
                                        <option value="সাহিওয়াল">
                                            সাহিওয়াল
                                        </option>
                                        <option value="জার্সি">জার্সি</option>
                                        <option value="রেড চিটাগাং">
                                            রেড চিটাগাং
                                        </option>
                                    </optgroup>

                                    <optgroup label="🐂 অন্যান্য">
                                        <option value="Bull">Bull</option>
                                        <option value="বলদ">বলদ</option>
                                        <option value="বাছুর">বাছুর</option>
                                    </optgroup>
                                </select>

                                <input
                                    disabled={!canSelectWeight}
                                    className="input"
                                    placeholder="ওজন (কেজি)"
                                    type="number"
                                    value={data.weight}
                                    onChange={(e) =>
                                        setData('weight', e.target.value)
                                    }
                                />

                                <select
                                    disabled={!canSelectGender}
                                    className="input"
                                    value={data.gender}
                                    onChange={(e) =>
                                        setData('gender', e.target.value)
                                    }
                                >
                                    <option value="">
                                        লিঙ্গ নির্বাচন করুন
                                    </option>
                                    <option value="male">পুরুষ</option>
                                    <option value="female">স্ত্রী</option>
                                </select>

                                <input
                                    disabled={!canSelectTemperature}
                                    className="input"
                                    placeholder="তাপমাত্রা (°C)"
                                    type="number"
                                    value={data.temperature}
                                    onChange={(e) =>
                                        setData('temperature', e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        {/* ================= Disease Selection ================= */}
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg lg:p-8">
                            {/* Header */}
                            <div className="mb-6 flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 text-2xl shadow-lg">
                                    🦠
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">
                                        Disease Selection
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Select the diagnosed disease to
                                        automatically load symptoms and
                                        treatment information.
                                    </p>
                                </div>
                            </div>

                            {/* Select */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">
                                    Select Disease
                                </label>

                                <select
                                    value={selectedDisease}
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        setSelectedDisease(value);

                                        setData('symptom', '');
                                        setData('treatment_dosage', '');
                                        setData('causes', '');
                                        setData('advice', '');
                                        setData('disease_description', '');

                                        if (value === 'other') {
                                            return;
                                        }

                                        const disease = diseases.find(
                                            (d) => d.slug === value,
                                        );

                                        if (disease) {
                                            setData(
                                                'disease_name',
                                                disease.name,
                                            );
                                            setData(
                                                'causes',
                                                disease.causes ?? '',
                                            );
                                            setData(
                                                'advice',
                                                disease.advice ?? '',
                                            );
                                            setData(
                                                'disease_description',
                                                disease.category,
                                            );

                                            fetchSymptoms(value);
                                            fetchTreatment(value);
                                        }
                                    }}
                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm transition-all duration-300 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100 focus:outline-none"
                                >
                                    <option value="">🔍 Select Disease</option>

                                    {diseases.map((d) => (
                                        <option key={d.id} value={d.slug}>
                                            {d.name}
                                        </option>
                                    ))}

                                    <option value="other">
                                        ➕ Other Disease
                                    </option>
                                </select>
                            </div>

                            {/* Other Disease */}
                            {selectedDisease === 'other' && (
                                <div className="mt-8 rounded-2xl border border-red-100 bg-red-50/40 p-6">
                                    <div className="mb-5 flex items-center gap-3">
                                        <div className="rounded-xl bg-red-500 p-2 text-white shadow">
                                            ✍️
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-slate-800">
                                                Add Custom Disease
                                            </h3>

                                            <p className="text-sm text-slate-500">
                                                Enter disease information
                                                manually.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-5">
                                        {/* Disease Name */}
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                                Disease Name
                                            </label>

                                            <input
                                                type="text"
                                                placeholder="Enter disease name..."
                                                value={customDisease}
                                                onChange={(e) => {
                                                    setCustomDisease(
                                                        e.target.value,
                                                    );
                                                    setData(
                                                        'disease_name',
                                                        e.target.value,
                                                    );
                                                }}
                                                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 transition-all focus:border-red-500 focus:ring-4 focus:ring-red-100 focus:outline-none"
                                            />
                                        </div>

                                        {/* Symptoms */}
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                                Symptoms
                                            </label>

                                            <textarea
                                                rows={5}
                                                placeholder="Describe disease symptoms..."
                                                value={data.symptom}
                                                onChange={(e) =>
                                                    setData(
                                                        'symptom',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 transition-all focus:border-red-500 focus:ring-4 focus:ring-red-100 focus:outline-none"
                                            />
                                        </div>

                                        {/* Treatment */}
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                                Treatment & Dosage
                                            </label>

                                            <textarea
                                                rows={5}
                                                placeholder="Write treatment and medicine dosage..."
                                                value={data.treatment_dosage}
                                                onChange={(e) =>
                                                    setData(
                                                        'treatment_dosage',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 transition-all focus:border-red-500 focus:ring-4 focus:ring-red-100 focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* SECTION 3 */}

                        {selectedDisease !== 'other' && (
                            <>
                                <div>
                                    <h2 className="mb-4 flex items-center justify-between text-lg font-semibold text-gray-800">
                                        {/* LEFT SIDE */}
                                        <div className="flex items-center gap-2">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-blue-500">
                                                📋
                                            </span>

                                            <span className="relative">
                                                রোগের লক্ষণ
                                                <span className="absolute -bottom-1 left-0 h-[2px] w-12 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"></span>
                                            </span>
                                        </div>

                                        {/* RIGHT SIDE LOADING */}
                                        {loadingSymptoms && (
                                            <div className="flex animate-pulse items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs text-blue-600">
                                                <span className="h-2 w-2 animate-ping rounded-full bg-blue-500"></span>
                                                Loading
                                            </div>
                                        )}
                                    </h2>

                                    {data.symptom ? (
                                        <div className="flex flex-wrap gap-2">
                                            {data.symptom
                                                .split(',')
                                                .map((item, index) => (
                                                    <span
                                                        key={index}
                                                        className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-700"
                                                    >
                                                        <span className="text-blue-500">
                                                            •
                                                        </span>
                                                        {item.trim()}
                                                    </span>
                                                ))}
                                        </div>
                                    ) : (
                                        <span className="text-sm text-gray-400">
                                            রোগের লক্ষণ
                                        </span>
                                    )}
                                </div>

                                {/* SECTION 4 */}
                                <div>
                                    <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                                        {/* ICON */}
                                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-purple-200 bg-purple-50 text-purple-500">
                                            💊
                                        </span>

                                        {/* TITLE */}
                                        <span className="relative">
                                            চিকিৎসা ওষুধের ডোজ
                                            <span className="absolute -bottom-1 left-0 h-[2px] w-12 rounded-full bg-gradient-to-r from-purple-400 to-purple-600"></span>
                                        </span>
                                    </h2>

                                    {data.treatment_dosage ? (
                                        <div className="overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-white via-emerald-50 to-green-50 shadow-lg">
                                            {/* Header */}
                                            <div className="flex items-center gap-3 border-b border-emerald-100 bg-gradient-to-r from-emerald-600 to-green-600 px-5 py-4">
                                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-xl backdrop-blur">
                                                    💊
                                                </div>

                                                <div>
                                                    <h3 className="font-bold text-white">
                                                        Treatment & Medicine
                                                        Dosage
                                                    </h3>

                                                    <p className="text-xs text-emerald-100">
                                                        Recommended medicines
                                                        and treatment procedure
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Body */}
                                            <div className="space-y-4 p-5">
                                                {data.treatment_dosage
                                                    .split('\n')
                                                    .filter(
                                                        (item) =>
                                                            item.trim() !== '',
                                                    )
                                                    .map((item, index) => (
                                                        <div
                                                            key={index}
                                                            className="group flex items-start gap-4 rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                                                        >
                                                            {/* Number */}
                                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-sm font-bold text-white shadow">
                                                                {index + 1}
                                                            </div>

                                                            {/* Text */}
                                                            <div className="flex-1">
                                                                <p className="leading-7 text-slate-700">
                                                                    {item}
                                                                </p>
                                                            </div>

                                                            {/* Icon */}
                                                            <div className="text-xl transition-transform duration-300 group-hover:scale-110">
                                                                💉
                                                            </div>
                                                        </div>
                                                    ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center">
                                            <div className="mb-3 text-5xl opacity-60">
                                                💊
                                            </div>

                                            <h4 className="font-semibold text-slate-700">
                                                No Treatment Information
                                            </h4>

                                            <p className="mt-2 text-sm text-slate-500">
                                                Treatment recommendations and
                                                medicine dosage will appear
                                                here.
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* SECTION 5 */}
                                <div>
                                    <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                                        {/* ICON */}
                                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-green-200 bg-green-50 text-green-500">
                                            🧾
                                        </span>

                                        {/* TITLE */}
                                        <span className="relative">
                                            রোগের ধরন
                                            <span className="absolute -bottom-1 left-0 h-[2px] w-12 rounded-full bg-gradient-to-r from-green-400 to-green-600"></span>
                                        </span>
                                    </h2>
                                    {data.disease_description ? (
                                        <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-green-700">
                                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-xs text-white">
                                                ✓
                                            </span>

                                            <span className="font-medium">
                                                {data.disease_description}
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="text-sm text-gray-400">
                                            রোগের ধরন
                                        </span>
                                    )}
                                </div>

                                {/* SECTION 6 - CAUSES */}
                                <div>
                                    <h2 className="mb-4 text-lg font-semibold text-gray-800">
                                        🦠 রোগের কারণ
                                    </h2>

                                    {data.causes ? (
                                        <Link
                                            href={`/diseases/${selectedDisease}`}
                                            className="block rounded-xl border bg-yellow-50 p-4 transition hover:bg-yellow-100"
                                        >
                                            {/* SHORT PREVIEW */}
                                            <p className="line-clamp-3 text-sm leading-6 whitespace-pre-line text-yellow-900">
                                                {data.causes}
                                            </p>

                                            {/* READ MORE BUTTON */}
                                            <div className="mt-3 flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline">
                                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                                                    →
                                                </span>
                                                Read More
                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="rounded-xl border bg-gray-50 p-4 text-sm text-gray-500">
                                            রোগের কারণ নেই
                                        </div>
                                    )}
                                </div>

                                {/* SECTION 7 - ADVICE */}
                                <div>
                                    <h2 className="mb-4 text-lg font-semibold text-gray-800">
                                        💡 পরামর্শ (Advice)
                                    </h2>

                                    {data.advice ? (
                                        <div className="inline-flex max-w-full items-start gap-2 rounded-xl border bg-green-50 px-4 py-3 text-green-800">
                                            {/* TICK ICON */}
                                            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-xs font-bold text-white">
                                                ✓
                                            </span>

                                            {/* TEXT */}
                                            <span className="leading-relaxed">
                                                {data.advice}
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="text-sm text-gray-400">
                                            পরামর্শ নেই
                                        </span>
                                    )}
                                </div>
                            </>
                        )}

                        {/* BUTTON */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
                        >
                            {processing ? 'Creating...' : 'Create Treatment'}
                        </button>
                    </form>
                </div>

                {/* STYLE */}
                <style>{`
                .input {
                    width: 100%;
                    padding: 12px 14px;
                    border: 1px solid #d1d5db;
                    border-radius: 12px;
                    outline: none;
                    transition: 0.2s;
                    background: white;
                }
                .input:focus {
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
                }
            `}</style>
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        {
            title: 'প্রেসক্রিপশন তৈরি করুন ',
            href: TreatmentController.index,
        },
    ],
};
