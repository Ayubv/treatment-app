import { useForm } from "@inertiajs/react";

type Disease = {
    id: number;
    name: string;
};

type Symptom = {
    id: number;
    disease_id: number;
    symptom: string;
};

interface SymptomFormProps {
    diseases: Disease[];
    symptom?: Symptom;
    submitLabel: string;
    onSubmit: (data: {
        disease_id: number;
        symptom: string;
    }) => void;
}

export default function SymptomForm({
    diseases,
    symptom,
    submitLabel,
    onSubmit,
}: SymptomFormProps) {
    const { data, setData, processing, errors } = useForm({
        disease_id: symptom?.disease_id ?? 0,
        symptom: symptom?.symptom ?? "",
    });

    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();

        onSubmit({
            disease_id: Number(data.disease_id),
            symptom: data.symptom.trim(),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Disease */}
            <div>
                <label
                    htmlFor="disease_id"
                    className="mb-2 block text-sm font-medium"
                >
                    Disease
                </label>

                <select
                    id="disease_id"
                    value={data.disease_id}
                    onChange={(e) =>
                        setData("disease_id", Number(e.target.value))
                    }
                    className="w-full rounded-lg border px-4 py-3 focus:border-emerald-500 focus:outline-none"
                >
                    <option value={0}>Select Disease</option>

                    {diseases.map((disease) => (
                        <option key={disease.id} value={disease.id}>
                            {disease.name}
                        </option>
                    ))}
                </select>

                {errors.disease_id && (
                    <p className="mt-1 text-sm text-red-600">
                        {errors.disease_id}
                    </p>
                )}
            </div>

            {/* Symptom */}
            <div>
                <label
                    htmlFor="symptom"
                    className="mb-2 block text-sm font-medium"
                >
                    Symptom
                </label>

                <textarea
                    id="symptom"
                    rows={5}
                    value={data.symptom}
                    onChange={(e) => setData("symptom", e.target.value)}
                    placeholder="Enter symptom..."
                    className="w-full rounded-lg border px-4 py-3 focus:border-emerald-500 focus:outline-none"
                />

                {errors.symptom && (
                    <p className="mt-1 text-sm text-red-600">
                        {errors.symptom}
                    </p>
                )}
            </div>

            {/* Submit */}
            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {processing ? "Saving..." : submitLabel}
                </button>
            </div>
        </form>
    );
}