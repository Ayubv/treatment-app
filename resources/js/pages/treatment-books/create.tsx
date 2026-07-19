import { useForm } from '@inertiajs/react';
import React from 'react';
import TreatmentBookController from '@/actions/App/Http/Controllers/TreatmentBookController';
interface Disease {
    id: number;
    name: string;
}

interface Props {
    diseases: Disease[];
}

export default function Create({ diseases }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        disease_id: '',
        medicine_name: '',
        dosage: '',
        duration: '',
        instruction: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post(TreatmentBookController.store().url);
    };

    return (
        <div className="mx-auto max-w-4xl p-8">
            <div className="rounded-2xl border border-gray-200 bg-white shadow-lg">
                <div className="border-b px-8 py-6">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Create Treatment Book
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Add a new treatment record.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-6 p-8">
                    {/* Disease */}

                    <div>
                        <label className="mb-2 block font-medium">
                            Disease
                        </label>

                        <select
                            value={data.disease_id}
                            onChange={(e) =>
                                setData('disease_id', e.target.value)
                            }
                            className="w-full rounded-lg border p-3"
                        >
                            <option value="">Select Disease</option>

                            {diseases.map((disease) => (
                                <option key={disease.id} value={disease.id}>
                                    {disease.name}
                                </option>
                            ))}
                        </select>

                        {errors.disease_id && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.disease_id}
                            </p>
                        )}
                    </div>

                    {/* Medicine Name */}
                    <div>
                        <label className="mb-2 block font-medium">
                            Medicine Name
                        </label>

                        <textarea
                            rows={5}
                            value={data.medicine_name}
                            onChange={(e) =>
                                setData('medicine_name', e.target.value)
                            }
                            className="w-full rounded-lg border border-gray-300 p-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:outline-none"
                            placeholder={`Example:
                                Inj. Calcium Borogluconate
                                Vitamin D3
                                NSAIDs`}
                        />

                        {errors.medicine_name && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.medicine_name}
                            </p>
                        )}
                    </div>

                    {/* Dosage */}

                    <div>
                        <label className="mb-2 block font-medium">Dosage</label>

                        <textarea
                            rows={3}
                            value={data.dosage}
                            onChange={(e) => setData('dosage', e.target.value)}
                            className="w-full rounded-lg border p-3"
                        />
                    </div>

                    {/* Duration */}

                    <div>
                        <label className="mb-2 block font-medium">
                            Duration
                        </label>

                        <textarea
                            rows={2}
                            value={data.duration}
                            onChange={(e) =>
                                setData('duration', e.target.value)
                            }
                            className="w-full rounded-lg border p-3"
                        />
                    </div>

                    {/* Instruction */}

                    <div>
                        <label className="mb-2 block font-medium">
                            Instruction
                        </label>

                        <textarea
                            rows={5}
                            value={data.instruction}
                            onChange={(e) =>
                                setData('instruction', e.target.value)
                            }
                            className="w-full rounded-lg border p-3"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Save Treatment'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
