import { useForm } from '@inertiajs/react';

import React from 'react';

import TreatmentBookController from '@/actions/App/Http/Controllers/TreatmentBookController';

interface Disease {
    id: number;
    name: string;
}

interface TreatmentBook {
    id: number;
    disease_id: number;
    medicine_name: string;
    dosage: string;
    duration: string;
    instruction: string;
}

interface Props {
    treatmentBook: TreatmentBook;
    diseases: Disease[];
}

export default function Edit({ treatmentBook, diseases }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        disease_id: treatmentBook.disease_id,
        medicine_name: treatmentBook.medicine_name,
        dosage: treatmentBook.dosage ?? '',
        duration: treatmentBook.duration ?? '',
        instruction: treatmentBook.instruction ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        put(TreatmentBookController.update(treatmentBook.id).url);
    };

    return (
        <div className="mx-auto max-w-4xl p-8">
            <div className="overflow-hidden rounded-2xl border bg-white shadow-lg">
                <div className="border-b bg-gradient-to-r from-emerald-600 to-green-600 px-8 py-6">
                    <h1 className="text-2xl font-bold text-white">
                        Edit Treatment Book
                    </h1>

                    <p className="mt-2 text-emerald-100">
                        Update treatment information.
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
                                setData('disease_id', Number(e.target.value))
                            }
                            className="w-full rounded-lg border border-gray-300 p-3 focus:border-emerald-500 focus:outline-none"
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

                    {/* Medicine */}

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
                            placeholder={`Enter one medicine per line

Example:
Activated Charcoal
Supportive IV Fluids
Vitamin B Complex`}
                            className="w-full rounded-lg border border-gray-300 p-3 focus:border-emerald-500 focus:outline-none"
                        />

                        {errors.medicine_name && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.medicine_name}
                            </p>
                        )}

                        {/* Preview */}
                        {data.medicine_name && (
                            <div className="mt-4">
                                <h4 className="mb-2 font-medium text-gray-700">
                                    Medicine Preview
                                </h4>

                                <div className="space-y-2">
                                    {data.medicine_name
                                        .split('\n')
                                        .filter(
                                            (medicine) =>
                                                medicine.trim() !== '',
                                        )
                                        .map((medicine, index) => (
                                            <div
                                                key={index}
                                                className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-700"
                                            >
                                                • {medicine}
                                            </div>
                                        ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Dosage */}

                    <div>
                        <label className="mb-2 block font-medium">Dosage</label>

                        <textarea
                            rows={3}
                            value={data.dosage}
                            onChange={(e) => setData('dosage', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 p-3 focus:border-emerald-500 focus:outline-none"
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
                            className="w-full rounded-lg border border-gray-300 p-3 focus:border-emerald-500 focus:outline-none"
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
                            className="w-full rounded-lg border border-gray-300 p-3 focus:border-emerald-500 focus:outline-none"
                        />
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="rounded-lg border px-6 py-3 font-medium hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                            {processing ? 'Updating...' : 'Update Treatment'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
