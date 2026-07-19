import { Head, router } from "@inertiajs/react";
import SymptomForm from "../../components/symptom-form";

type Disease = {
    id: number;
    name: string;
};

type Symptom = {
    id: number;
    disease_id: number;
    symptom: string;
};

interface EditProps {
    symptom: Symptom;
    diseases: Disease[];
}

export default function Edit({
    symptom,
    diseases,
}: EditProps) {
    const handleSubmit = (data: {
        disease_id: number;
        symptom: string;
    }) => {
        router.put(`/symptoms/${symptom.id}`, data);
    };

    return (
       <>
    <Head title="Edit Symptom" />

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">

        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">

            {/* Hero Section */}
            <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 shadow-2xl">

                <div className="flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">

                    <div>

                        <span className="inline-flex rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
                            Symptom Management
                        </span>

                        <h1 className="mt-4 text-3xl font-bold text-white md:text-4xl">
                            Edit Symptom
                        </h1>

                        <p className="mt-2 max-w-2xl text-blue-100">
                            Update symptom information associated with diseases.
                            Ensure all details are correct before saving.
                        </p>

                    </div>

                    <div className="hidden lg:flex">

                        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white/15 text-6xl backdrop-blur">
                            🩺
                        </div>

                    </div>

                </div>

            </div>

            {/* Form Card */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

                {/* Card Header */}

                <div className="border-b bg-slate-50 px-8 py-6">

                    <h2 className="text-xl font-semibold text-slate-800">
                        Symptom Details
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Modify the symptom details below and click
                        <strong> Update Symptom</strong> to save changes.
                    </p>

                </div>

                {/* Form */}

                <div className="p-8">

                    <SymptomForm
                        diseases={diseases}
                        symptom={symptom}
                        submitLabel="Update Symptom"
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>

        </div>

    </div>
</>
    );
}