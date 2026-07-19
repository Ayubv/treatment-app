import { Head, router } from "@inertiajs/react";
import SymptomForm from "../../components/symptom-form";
//import { store } from "@/actions/Laravel/Passkeys/Http/Controllers/PasskeyRegistrationController";

type Disease = {
    id: number;
    name: string;
};

interface CreateProps {
    diseases: Disease[];
}

export default function Create({ diseases }: CreateProps) {
    const handleSubmit = (data: {
        disease_id: number;
        symptom: string;
    }) => {
        router.post("/symptoms", data);
        
    };

    return (
      <>
    <Head title="Create Symptom" />

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">

        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">

            {/* Hero Section */}

            <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 shadow-2xl">

                <div className="flex flex-col justify-between gap-8 p-8 lg:flex-row lg:items-center">

                    <div>

                        <span className="inline-flex rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
                            Disease Management
                        </span>

                        <h1 className="mt-4 text-4xl font-bold text-white">
                            Create Symptom
                        </h1>

                        <p className="mt-3 max-w-2xl text-emerald-100">
                            Add a new symptom and associate it with a disease.
                            Accurate symptom information helps improve disease
                            diagnosis and treatment recommendations.
                        </p>

                    </div>

                    <div className="hidden lg:flex">

                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/15 text-6xl backdrop-blur">
                            🩺
                        </div>

                    </div>

                </div>

            </div>

            {/* Form Card */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

                {/* Card Header */}

                <div className="border-b border-slate-200 bg-slate-50 px-8 py-6">

                    <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">

                            <span className="text-3xl">
                                📋
                            </span>

                        </div>

                        <div>

                            <h2 className="text-2xl font-bold text-slate-800">
                                Symptom Information
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Fill in the required information below to create
                                a new symptom record.
                            </p>

                        </div>

                    </div>

                </div>

                {/* Form */}

                <div className="p-8">

                    <SymptomForm
                        diseases={diseases}
                        submitLabel="Create Symptom"
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>

            {/* Bottom Tips */}

            <div className="mt-8 grid gap-5 md:grid-cols-3">

                <div className="rounded-2xl border bg-white p-6 shadow-sm">

                    <div className="mb-3 text-3xl">
                        🦠
                    </div>

                    <h3 className="font-semibold text-slate-800">
                        Select Disease
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        Choose the disease that the symptom belongs to.
                    </p>

                </div>

                <div className="rounded-2xl border bg-white p-6 shadow-sm">

                    <div className="mb-3 text-3xl">
                        📝
                    </div>

                    <h3 className="font-semibold text-slate-800">
                        Enter Symptoms
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        Add one or multiple symptoms clearly and accurately.
                    </p>

                </div>

                <div className="rounded-2xl border bg-white p-6 shadow-sm">

                    <div className="mb-3 text-3xl">
                        ✅
                    </div>

                    <h3 className="font-semibold text-slate-800">
                        Save Record
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        Review your information before creating the symptom.
                    </p>

                </div>

            </div>

        </div>

    </div>

</>
    );
}