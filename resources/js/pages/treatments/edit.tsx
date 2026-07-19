import { Form, Head, usePage} from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import TreatmentController from '@/actions/App/Http/Controllers/TreatmentController';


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
};

type PageProps = {
    treatment: Treatment;
};

export default function Edit() {
    const { treatment } = usePage<PageProps>().props;
    const [breed, setBreed] = useState(treatment.cattle_breed.trim());

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 px-4 py-10">
            <Head title="প্রেসক্রিপশন (Prescription)" />
            <div className="mx-auto max-w-3xl">
                {/* HEADER */}

                <div className="mb-8 flex flex-col-reverse items-start justify-between gap-4 md:flex-row md:items-center">
                    {/* LEFT SIDE - TITLE */}
                    <div className="text-left">
                        <h1 className="text-3xl font-bold text-gray-800">
                            ✏️ Edit Treatment
                        </h1>
                        <p className="mt-2 text-gray-500">
                            রোগ নির্ণয় → লক্ষণ শনাক্তকরণ → চিকিৎসা পরিকল্পনা
                        </p>
                    </div>

                    {/* RIGHT SIDE - BACK BUTTON */}
                    <div className="flex w-full justify-end md:w-auto">
                        <Link
                            href={TreatmentController.index()}
                            className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-gray-700 shadow-sm transition hover:bg-gray-50"
                        >
                            ⬅️ Back
                        </Link>
                    </div>
                </div>
                {/* FORM */}
                <Form action={`/treatments/${treatment.id}`} method="put">
                    {({ errors, processing, wasSuccessful }) => (
                        <div className="space-y-8 rounded-2xl border bg-white/80 p-8 shadow-xl backdrop-blur-md">
                            {/* SUCCESS */}
                            {wasSuccessful && (
                                <div className="rounded-xl border border-green-200 bg-green-100 p-3 text-green-700">
                                    ✅ Treatment updated successfully!
                                </div>
                            )}

                            {/* SECTION 1 */}
                            <div>
                                <h2 className="mb-4 text-lg font-semibold text-gray-700">
                                    🐮 প্রাণীর তথ্য
                                </h2>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <Field
                                        label="খামারির নাম"
                                        error={errors.name}
                                    >
                                        <input
                                            name="name"
                                            defaultValue={treatment.name}
                                            className="input"
                                        />
                                    </Field>

                                    <Field
                                        label="প্রাণীর বয়স"
                                        error={errors.age}
                                    >
                                        <input
                                            name="age"
                                            type="number"
                                            defaultValue={treatment.age}
                                            className="input"
                                        />
                                    </Field>

                                    <select
                                       name="cattle_breed"
                                        value={breed}
                                        onChange={(e) =>
                                            setBreed(e.target.value)
                                        }
                                        className="input"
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
                                            <option value="জার্সি">
                                                জার্সি
                                            </option>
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

                                  
                                    <Field
                                        label="ওজন (কেজি)"
                                        error={errors.weight}
                                    >
                                        <input
                                            name="weight"
                                            type="number"
                                            defaultValue={treatment.weight}
                                            className="input"
                                        />
                                    </Field>

                                    <Field label="লিঙ্গ" error={errors.gender}>
                                        <select
                                            name="gender"
                                            defaultValue={treatment.gender}
                                            className="input"
                                        >
                                            <option value="">লিঙ্গ নির্বাচন করুন</option>
                                            <option value="male">পুরুষ</option>
                                            <option value="female">
                                                স্ত্রী
                                            </option>
                                        </select>
                                    </Field>

                                    <Field
                                        label="তাপমাত্রা (°C)"
                                        error={errors.temperature}
                                    >
                                        <input
                                            name="temperature"
                                            type="number"
                                            defaultValue={treatment.temperature}
                                            className="input"
                                        />
                                    </Field>
                                </div>
                            </div>

                            {/* SECTION 2 */}
                            <div>
                                <h2 className="mb-4 text-lg font-semibold text-gray-700">
                                    🦠 রোগ নির্বাচন
                                </h2>

                                <Field
                                    label="রোগের নাম"
                                    error={errors.disease_name}
                                >
                                    <input
                                        name="disease_name"
                                        defaultValue={treatment.disease_name}
                                        className="input"
                                    />
                                </Field>

                                <div className="mt-4">
                                    <label className="text-sm font-medium text-gray-600">
                                        রোগের লক্ষণ
                                    </label>
                                    <textarea
                                        name="symptom"
                                        rows={3}
                                        defaultValue={treatment.symptom}
                                        className="input mt-1"
                                    />
                                    {errors.symptom && (
                                        <p className="text-sm text-red-500">
                                            {errors.symptom}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* SECTION 3 */}
                            <div>
                                <h2 className="mb-4 text-lg font-semibold text-gray-700">
                                    💊 চিকিৎসা পরিকল্পনা
                                </h2>

                                <Field
                                    label="চিকিৎসা ও ওষুধের মাত্রা"
                                    error={errors.treatment_dosage}
                                >
                                    <input
                                        name="treatment_dosage"
                                        defaultValue={
                                            treatment.treatment_dosage
                                        }
                                        className="input"
                                    />
                                </Field>

                                <div className="mt-4">
                                    <label className="text-sm font-medium text-gray-600">
                                        রোগের ধরন
                                    </label>
                                    <textarea
                                        name="disease_description"
                                        rows={4}
                                        defaultValue={
                                            treatment.disease_description
                                        }
                                        className="input mt-1"
                                    />
                                    {errors.description && (
                                        <p className="text-sm text-red-500">
                                            {errors.disease_description}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* BUTTON */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
                            >
                                {processing
                                    ? 'Updating...'
                                    : 'Update Treatment'}
                            </button>
                        </div>
                    )}
                </Form>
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
    );
}

/* Helper Component */
function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-600">
                {label}
            </label>
            {children}
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}
Edit.layout = {
    breadcrumbs: [
        {
            title: 'পরিবর্তন সংরক্ষণ করুন',
            href: TreatmentController.edit,
        },
    ],
};