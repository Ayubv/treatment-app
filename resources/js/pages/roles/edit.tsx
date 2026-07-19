import { Head, Link, useForm } from '@inertiajs/react';

import type { FormEventHandler } from 'react';

import { index, update } from '@/actions/App/Http/Controllers/RoleController';

interface Permission {
    id: number;
    name: string;
}

interface Role {
    id: number;
    name: string;
    permissions: Permission[];
}

interface Props {
    role: Role;
    permissions: Permission[];
}

export default function Edit({
    role,
    permissions,
}: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: role.name,
        permissions: role.permissions.map((permission) => permission.id),
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        put(update(role.id).url);
    };

    return (
       <>
    <Head title="Edit Role" />

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">

        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">

            {/* Hero Section */}

            <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-2xl">

                <div className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
                            Role Management
                        </span>

                        <h1 className="mt-4 text-4xl font-bold text-white">
                            Edit Role
                        </h1>

                        <p className="mt-3 max-w-2xl text-blue-100">
                            Update the role information and manage assigned
                            permissions for your application.
                        </p>

                    </div>

                    <div className="hidden lg:flex">

                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/15 text-6xl backdrop-blur">
                            ✏️
                        </div>

                    </div>

                </div>

            </div>

            {/* Form */}

            <form
                onSubmit={submit}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >

                {/* Header */}

                <div className="border-b bg-slate-50 px-8 py-6">

                    <h2 className="text-2xl font-bold text-slate-800">
                        Role Details
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        Modify the role information and update its permissions.
                    </p>

                </div>

                {/* Body */}

                <div className="space-y-8 p-8">

                    {/* Role Name */}

                    <div>

                        <label className="mb-3 block text-sm font-semibold text-slate-700">
                            Role Name
                        </label>

                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) =>
                                setData("name", e.target.value)
                            }
                            placeholder="Role Name"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
                        />

                        {errors.name && (
                            <p className="mt-2 text-sm text-red-600">
                                {errors.name}
                            </p>
                        )}

                    </div>

                    {/* Permissions */}

                    <div>

                        <div className="mb-4 flex items-center justify-between">

                            <label className="text-sm font-semibold text-slate-700">
                                Assigned Permissions
                            </label>

                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                {data.permissions.length} Selected
                            </span>

                        </div>

                        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:grid-cols-2 lg:grid-cols-3">

                            {permissions.map((permission) => (

                                <label
                                    key={permission.id}
                                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-500 hover:bg-blue-50"
                                >

                                    <input
                                        type="checkbox"
                                        checked={data.permissions.includes(
                                            permission.id
                                        )}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setData("permissions", [
                                                    ...data.permissions,
                                                    permission.id,
                                                ]);
                                            } else {
                                                setData(
                                                    "permissions",
                                                    data.permissions.filter(
                                                        (id) =>
                                                            id !==
                                                            permission.id
                                                    )
                                                );
                                            }
                                        }}
                                        className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                    />

                                    <span className="text-sm font-medium text-slate-700">
                                        {permission.name}
                                    </span>

                                </label>

                            ))}

                        </div>

                        {errors.permissions && (
                            <p className="mt-3 text-sm text-red-600">
                                {errors.permissions}
                            </p>
                        )}

                    </div>

                </div>

                {/* Footer */}

                <div className="flex flex-col-reverse gap-4 border-t bg-slate-50 px-8 py-6 sm:flex-row sm:justify-end">

                    <Link
                        href={index().url}
                        className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-center font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {processing ? (
                            <span className="flex items-center gap-2">
                                <svg
                                    className="h-5 w-5 animate-spin"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v8H4z"
                                    />
                                </svg>

                                Updating...
                            </span>
                        ) : (
                            "Update Role"
                        )}
                    </button>

                </div>

            </form>

        </div>

    </div>

</>
    );
}
