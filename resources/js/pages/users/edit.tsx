
import { Head, Link, useForm } from '@inertiajs/react';

import type { FormEventHandler } from "react";
import {index, update } from "@/actions/App/Http/Controllers/UserController";






interface Role {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    roles: Role[];
}

interface Props {
    user: User;
    roles: Role[];
}

export default function Edit({ user, roles }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        role: user.roles[0]?.name ?? 'user',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

       put(update(user.id).url);
    };

    return (
      <>
    <Head title="Edit User" />

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 p-4 sm:p-6 lg:p-10">

        <div className="mx-auto max-w-3xl">

            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        ✏️ Edit User
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Update user information and assign a role.
                    </p>
                </div>

                <Link
                    href={index().url}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-100"
                >
                    ← Back
                </Link>

            </div>

            {/* Card */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

                {/* Card Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-green-600 px-8 py-6">

                    <h2 className="text-2xl font-bold text-white">
                        User Details
                    </h2>

                    <p className="mt-1 text-sm text-emerald-100">
                        Update user profile information below.
                    </p>

                </div>

                {/* Form */}
                <form
                    onSubmit={submit}
                    className="space-y-8 p-8"
                >

                    {/* Name */}
                    <div>

                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Full Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={(e) =>
                                setData("name", e.target.value)
                            }
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                bg-white
                                px-4
                                py-3
                                transition
                                focus:border-emerald-500
                                focus:ring-4
                                focus:ring-emerald-100
                                focus:outline-none
                            "
                            placeholder="Enter full name"
                        />

                        {errors.name && (
                            <p className="mt-2 text-sm text-red-500">
                                {errors.name}
                            </p>
                        )}

                    </div>

                    {/* Email */}
                    <div>

                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) =>
                                setData("email", e.target.value)
                            }
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                bg-white
                                px-4
                                py-3
                                transition
                                focus:border-emerald-500
                                focus:ring-4
                                focus:ring-emerald-100
                                focus:outline-none
                            "
                            placeholder="example@email.com"
                        />

                        {errors.email && (
                            <p className="mt-2 text-sm text-red-500">
                                {errors.email}
                            </p>
                        )}

                    </div>

                    {/* Role */}
                    <div>

                        <label
                            htmlFor="role"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            User Role
                        </label>

                        <select
                            id="role"
                            value={data.role}
                            onChange={(e) =>
                                setData("role", e.target.value)
                            }
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                bg-white
                                px-4
                                py-3
                                transition
                                focus:border-emerald-500
                                focus:ring-4
                                focus:ring-emerald-100
                                focus:outline-none
                            "
                        >

                            {roles.map((role) => (
                                <option
                                    key={role.id}
                                    value={role.name}
                                >
                                    {role.name}
                                </option>
                            ))}

                        </select>

                        {errors.role && (
                            <p className="mt-2 text-sm text-red-500">
                                {errors.role}
                            </p>
                        )}

                    </div>

                    {/* Footer */}
                    <div className="flex flex-col-reverse gap-4 border-t pt-8 sm:flex-row sm:justify-end">

                        <Link
                            href={index().url}
                            className="
                                inline-flex
                                items-center
                                justify-center
                                rounded-xl
                                border
                                border-slate-300
                                bg-white
                                px-6
                                py-3
                                font-semibold
                                text-slate-700
                                transition
                                hover:bg-slate-100
                            "
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="
                                inline-flex
                                items-center
                                justify-center
                                rounded-xl
                                bg-gradient-to-r
                                from-emerald-600
                                to-green-600
                                px-6
                                py-3
                                font-semibold
                                text-white
                                shadow-lg
                                transition
                                hover:scale-[1.02]
                                hover:shadow-xl
                                disabled:cursor-not-allowed
                                disabled:opacity-60
                            "
                        >
                            {processing ? (
                                <>
                                    <svg
                                        className="mr-2 h-5 w-5 animate-spin"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            className="opacity-25"
                                        />

                                        <path
                                            fill="currentColor"
                                            className="opacity-75"
                                            d="M4 12a8 8 0 018-8v8H4z"
                                        />
                                    </svg>

                                    Updating...
                                </>
                            ) : (
                                "💾 Update User"
                            )}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    </div>
</>
    );
}
Edit.layout = {
    breadcrumbs: [
        {
            title: 'নতুন ব্যবহারকারী পরিবর্তন করুন',
            href: index(),
        },
    ],
};