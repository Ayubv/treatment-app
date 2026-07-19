import { Head, Link, useForm } from '@inertiajs/react';

import DiseaseController, {
    index,
    update,
} from '@/actions/App/Http/Controllers/DiseaseController';


interface Disease {
    id: number;
    name: string;
    slug: string;
    category: string;
    description: string;
    causes: string;
    advice: string;
}

interface Props {
    disease: Disease;
}

export default function Edit({ disease }: Props) {
    console.log(disease);
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        name: disease.name ?? '',
        category: disease.category || '',
        description: disease.description ?? '',
        causes: disease.causes ?? '',
        advice: disease.advice ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post(update(disease.id).url, {});
    };

    return (
        <>
            <Head title="Edit Disease" />

            <div className="min-h-screen bg-gray-50 py-10">
                <div className="mx-auto max-w-5xl">
                    {/* Header */}

                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-green-700">
                                ✏️ Edit Disease
                            </h1>

                            <p className="mt-2 text-gray-500">
                                Update livestock disease information
                            </p>
                        </div>

                        <Link
                            href={index().url}
                            className="rounded-lg border border-gray-300 px-5 py-3 hover:bg-gray-100"
                        >
                            ← Back
                        </Link>
                    </div>

                    <form
                        onSubmit={submit}
                        className="rounded-2xl bg-white p-8 shadow-lg"
                    >
                        <div className="grid gap-6 md:grid-cols-2">
                            {/* Disease Name */}

                            <div>
                                <label className="mb-2 block font-semibold">
                                    Disease Name
                                </label>

                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    className="w-full rounded-lg border p-3"
                                />

                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Category */}

                            <div>
                                <label className="mb-2 block font-semibold">
                                    Category
                                </label>

                                <select
                                    value={data.category}
                                    onChange={(e) =>
                                        setData('category', e.target.value)
                                    }
                                    className="w-full rounded-lg border p-3"
                                >
                                    <option value="">Select Category</option>

                                    <option value="Viral Diseases (ভাইরাল রোগ)">
                                        Viral Diseases (ভাইরাল রোগ)
                                    </option>

                                    <option value="Bacterial Diseases (ব্যাকটেরিয়াজনিত রোগ)">
                                        Bacterial Diseases (ব্যাকটেরিয়াজনিত
                                        রোগ)
                                    </option>

                                    <option value="Parasitic Diseases (পরজীবীজনিত রোগ)">
                                        Parasitic Diseases (পরজীবীজনিত রোগ)
                                    </option>

                                    <option value="Metabolic Diseases (বিপাকীয় রোগ)">
                                        Metabolic Diseases (বিপাকীয় রোগ)
                                    </option>

                                    <option value="Reproductive Diseases (প্রজননজনিত রোগ)">
                                        Reproductive Diseases (প্রজননজনিত রোগ)
                                    </option>
                                </select>
                            </div>
                        </div>

                        {/* Causes */}

                        <div className="mt-6">
                            <label className="mb-2 block font-semibold">
                                Causes
                            </label>

                            <textarea
                                rows={4}
                                value={data.causes}
                                onChange={(e) =>
                                    setData('causes', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                            />
                        </div>

                        {/* Advice */}

                        <div className="mt-6">
                            <label className="mb-2 block font-semibold">
                                Advice
                            </label>

                            <textarea
                                rows={4}
                                value={data.advice}
                                onChange={(e) =>
                                    setData('advice', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                            />
                        </div>

                        {/* Buttons */}

                        <div className="mt-10 flex justify-end gap-4">
                            <Link
                                href={index().url}
                                className="rounded-lg border border-gray-300 px-6 py-3 hover:bg-gray-100"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Disease'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
Edit.layout = {
    breadcrumbs: [
        {
            title: ' Edit Disease',
            href: DiseaseController.index,
        },
    ],
};
