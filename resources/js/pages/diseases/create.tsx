import { Head, Link, useForm } from '@inertiajs/react';

import DiseaseController, { store, index } from '@/actions/App/Http/Controllers/DiseaseController';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        category: '',
        description: '',
        causes: '',
        advice: '',
    });

    const submitForm = (e: React.FormEvent) => {
        e.preventDefault();

        post(store().url, {
            onSuccess: () => {
                // সফল হলে যা করতে চাও
            },
            onError: (errors) => {
                console.log(errors);
            },
        });
    };

    return (
        <>
            <Head title="Create Disease" />

            <div className="min-h-screen bg-gray-50 py-10">
                <div className="mx-auto max-w-4xl">
                    {/* Header */}

                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-green-700">
                                ➕ Create Disease
                            </h1>

                            <p className="mt-2 text-gray-500">
                                Add new livestock disease
                            </p>
                        </div>

                        <Link
                            href={index().url}
                            className="rounded-lg border px-5 py-3 hover:bg-gray-100"
                        >
                            ← Back
                        </Link>
                    </div>

                    <form
                        onSubmit={submitForm}
                        className="rounded-2xl bg-white p-8 shadow-lg"
                    >
                        {/* Disease Name */}

                        <div className="mb-6">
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
                                placeholder="Enter disease name"
                            />

                            {errors.name && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.name}
                                </p>
                            )}
                        </div>
                        {/* Category */}

                        <div className="mb-6">
                            <label className="mb-2 block font-semibold">
                                Category
                            </label>

                            <select
                                value={data.category}
                                onChange={(e) =>
                                    setData('category', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white p-3 focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none"
                            >
                                <option value="">Select Category</option>

                                <option value="Viral Disease">
                                    🦠 Viral Disease
                                </option>

                                <option value="Bacterial Disease">
                                    🧫 Bacterial Disease
                                </option>

                                <option value="Parasitic Disease">
                                    🪱 Parasitic Disease
                                </option>

                                <option value="Fungal Disease">
                                    🍄 Fungal Disease
                                </option>

                                <option value="Metabolic Disease">
                                    ⚡ Metabolic Disease
                                </option>

                                <option value="Nutritional Disease">
                                    🌾 Nutritional Disease
                                </option>

                                <option value="Reproductive Disease">
                                    🐄 Reproductive Disease
                                </option>

                                <option value="Respiratory Disease">
                                    🫁 Respiratory Disease
                                </option>

                                <option value="Digestive Disease">
                                    🍽️ Digestive Disease
                                </option>

                             

                                <option value="Poisoning">☠️ Food Poisoning</option>

                                <option value="Others">📋 Others</option>
                            </select>

                            {errors.category && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.category}
                                </p>
                            )}
                        </div>

                        {/* Description */}

                        <div className="mb-6">
                            <label className="mb-2 block font-semibold">
                                Description
                            </label>

                            <textarea
                                rows={5}
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                                placeholder="Disease description..."
                            />

                            {errors.description && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* Causes */}

                        <div className="mb-6">
                            <label className="mb-2 block font-semibold">
                                Causes
                            </label>

                            <textarea
                                rows={5}
                                value={data.causes}
                                onChange={(e) =>
                                    setData('causes', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                                placeholder="Disease causes..."
                            />

                            {errors.causes && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.causes}
                                </p>
                            )}
                        </div>

                        {/* Advice */}

                        <div className="mb-8">
                            <label className="mb-2 block font-semibold">
                                Advice
                            </label>

                            <textarea
                                rows={5}
                                value={data.advice}
                                onChange={(e) =>
                                    setData('advice', e.target.value)
                                }
                                className="w-full rounded-lg border p-3"
                                placeholder="Veterinary advice..."
                            />

                            {errors.advice && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.advice}
                                </p>
                            )}
                        </div>

                        {/* Buttons */}

                        <div className="flex justify-end gap-4">
                            <Link
                                href={index().url}
                                className="rounded-lg border px-6 py-3 hover:bg-gray-100"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Save Disease'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
Create.layout = {
    breadcrumbs: [
        {
            title: 'Create Disease',
            href: DiseaseController.index,
        },
    ],
};