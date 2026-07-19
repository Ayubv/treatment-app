import { Head, Link, useForm } from "@inertiajs/react";
import type { FormEventHandler } from "react";

import {
    index,
    update,
} from "@/actions/App/Http/Controllers/PermissionController";

interface Permission {
    id: number;
    name: string;
    guard_name: string;
}

interface Props {
    permission: Permission;
}

export default function Edit({ permission }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: permission.name,
        guard_name: permission.guard_name,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

    
         put(update(permission.id).url);
    };

    return (
        <>
            <Head title="Edit Permission" />

            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">

                <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">

                    {/* Hero Header */}

                    <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 shadow-2xl">

                        <div className="flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">

                            <div>

                                <span className="inline-flex rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
                                    Permission Management
                                </span>

                                <h1 className="mt-4 text-3xl font-bold text-white md:text-4xl">
                                    Edit Permission
                                </h1>

                                <p className="mt-2 max-w-xl text-blue-100">
                                    Modify permission details and update system access.
                                </p>

                            </div>

                            <div className="hidden h-24 w-24 items-center justify-center rounded-full bg-white/10 text-5xl backdrop-blur lg:flex">
                                ✏️
                            </div>

                        </div>

                    </div>

                    {/* Form Card */}

                    <form
                        onSubmit={submit}
                        className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
                    >

                        {/* Card Header */}

                        <div className="border-b bg-slate-50 px-8 py-6">

                            <h2 className="text-xl font-semibold text-slate-800">
                                Permission Information
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Update the permission information below.
                            </p>

                        </div>

                        {/* Form Body */}

                        <div className="space-y-8 p-8">

                            {/* Permission Name */}

                            <div>

                                <label className="mb-3 block text-sm font-semibold text-slate-700">
                                    Permission Name
                                </label>

                                <div className="relative">

                                    <svg
                                        className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M15 7a2 2 0 112.828 2.828l-6.5 6.5H9v-2.328l6-6z"
                                        />
                                    </svg>

                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                        placeholder="Example: users.create"
                                        className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-4 transition duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none"
                                    />

                                </div>

                                {errors.name && (
                                    <p className="mt-2 text-sm font-medium text-red-600">
                                        {errors.name}
                                    </p>
                                )}

                            </div>

                            {/* Guard */}

                            <div>

                                <label className="mb-3 block text-sm font-semibold text-slate-700">
                                    Guard Name
                                </label>

                                <div className="relative">

                                    <svg
                                        className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>

                                    <select
                                        value={data.guard_name}
                                        onChange={(e) =>
                                            setData(
                                                "guard_name",
                                                e.target.value
                                            )
                                        }
                                        className="w-full appearance-none rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 transition duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none"
                                    >
                                        <option value="web">
                                            🌐 Web Guard
                                        </option>

                                        <option value="api">
                                            ⚡ API Guard
                                        </option>

                                    </select>

                                </div>

                                {errors.guard_name && (
                                    <p className="mt-2 text-sm font-medium text-red-600">
                                        {errors.guard_name}
                                    </p>
                                )}

                            </div>

                            {/* Live Preview */}

                            <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-blue-50 p-6">

                                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-indigo-700">
                                    Live Preview
                                </h3>

                                <div className="flex flex-wrap gap-3">

                                    <span className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow">
                                        {data.name || "permission.name"}
                                    </span>

                                    <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
                                        {data.guard_name}
                                    </span>

                                </div>

                            </div>

                        </div>

                        {/* Footer */}

                        <div className="flex flex-col-reverse gap-4 border-t bg-slate-50 px-8 py-6 sm:flex-row sm:justify-end">

                            <Link
                                href={index().url}
                                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-3 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing ? (
                                    <>
                                        <svg
                                            className="mr-2 h-5 w-5 animate-spin"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-20"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            />

                                            <path
                                                className="opacity-80"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                            />
                                        </svg>

                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        💾 Update Permission
                                    </>
                                )}
                            </button>

                        </div>

                    </form>

                </div>

            </div>
        </>
    );
}