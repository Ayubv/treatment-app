import { Head, Link, router } from '@inertiajs/react';

import {
    create,
    destroy,
    edit,
} from '@/actions/App/Http/Controllers/PermissionController';

interface Permission {
    id: number;
    name: string;
    guard_name: string;
}

interface Props {
    permissions: Permission[];
}

export default function Index({ permissions }: Props) {
    const deletePermission = (id: number) => {
        if (!confirm('Are you sure you want to delete this permission?')) {
            return;
        }

        router.delete(destroy(String(id)).url);
    };

    return (
        <>
            <Head title="Permissions" />

            <div className="mx-auto max-w-7xl space-y-8 p-6">
                {/* Hero Header */}
                <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 shadow-xl">
                    <div className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-white">
                                🔐 Permission Management
                            </h1>

                            <p className="mt-3 max-w-2xl text-indigo-100">
                                Manage application permissions, access control
                                and authorization for your users and roles.
                            </p>
                        </div>

                        <Link
                            href={create().url}
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-indigo-50"
                        >
                            ➕ Create Permission
                        </Link>
                    </div>
                </div>

                {/* Stats & Search */}
                <div className="grid gap-6 lg:grid-cols-4">
                    <div className="rounded-2xl border bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Total Permissions
                        </p>

                        <h2 className="mt-2 text-4xl font-bold text-indigo-600">
                            {permissions.length}
                        </h2>
                    </div>

                    <div className="rounded-2xl border bg-white p-6 shadow-sm lg:col-span-3">
                        <div className="relative">
                            <svg
                                className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-5-5m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>

                            <input
                                type="text"
                                placeholder="Search permission..."
                                className="w-full rounded-xl border border-slate-300 py-3 pr-4 pl-12 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                    <div className="border-b bg-slate-50 px-6 py-4">
                        <h2 className="text-lg font-semibold text-slate-800">
                            Permission List
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-slate-100">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                        #
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                        Permission Name
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                        Guard
                                    </th>

                                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {permissions.length > 0 ? (
                                    permissions.map((permission, index) => (
                                        <tr
                                            key={permission.id}
                                            className="border-b transition duration-300 hover:bg-indigo-50"
                                        >
                                            <td className="px-6 py-5 font-semibold text-slate-500">
                                                {index + 1}
                                            </td>

                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 font-bold text-indigo-600">
                                                        🔑
                                                    </div>

                                                    <div>
                                                        <h3 className="font-semibold text-slate-800">
                                                            {permission.name}
                                                        </h3>

                                                        <p className="text-xs text-slate-500">
                                                            System Permission
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold text-emerald-700">
                                                    {permission.guard_name}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <div className="flex justify-center gap-3">
                                                    <Link
                                                        href={
                                                            edit(
                                                                String(
                                                                    permission.id,
                                                                ),
                                                            ).url
                                                        }
                                                        className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
                                                    >
                                                        ✏ Edit
                                                    </Link>

                                                    <button
                                                        onClick={() =>
                                                            deletePermission(
                                                                permission.id,
                                                            )
                                                        }
                                                        className="rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-red-700"
                                                    >
                                                        🗑 Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="py-20 text-center"
                                        >
                                            <div className="space-y-4">
                                                <div className="text-6xl">
                                                    🔐
                                                </div>

                                                <h3 className="text-xl font-semibold text-slate-700">
                                                    No Permissions Found
                                                </h3>

                                                <p className="text-slate-500">
                                                    Create your first permission
                                                    to start managing access.
                                                </p>

                                                <Link
                                                    href={create().url}
                                                    className="inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
                                                >
                                                    Create Permission
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}
