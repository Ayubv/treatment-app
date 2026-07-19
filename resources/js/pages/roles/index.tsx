import { Head, Link, router } from '@inertiajs/react';
import {
    create,
    destroy,
    edit,
    index,
} from '@/actions/App/Http/Controllers/RoleController';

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
    roles: Role[];
}

export default function Index({ roles }: Props) {
    const deleteRole = (id: number) => {
        if (!confirm('Are you sure you want to delete this role?')) {
            return;
        }

        router.delete(destroy(id).url);
    };

    return (
      <>
    <Head title="Roles" />

    <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6">

        {/* ================= HEADER ================= */}

        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 p-8 text-white shadow-xl">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                <div>

                    <h1 className="text-3xl font-bold lg:text-4xl">
                        Role Management
                    </h1>

                    <p className="mt-2 text-indigo-100">
                        Manage application roles and their permissions.
                    </p>

                </div>

                <Link
                    href={create().url}
                    className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-slate-100"
                >
                    ➕ Create Role
                </Link>

            </div>

        </div>

        {/* ================= SEARCH + STATS ================= */}

        <div className="grid gap-5 lg:grid-cols-4">

            <div className="rounded-2xl border bg-white p-5 shadow-sm">

                <p className="text-sm text-slate-500">
                    Total Roles
                </p>

                <h2 className="mt-2 text-3xl font-bold text-indigo-600">
                    {roles.length}
                </h2>

            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">

                <p className="text-sm text-slate-500">
                    Total Permissions
                </p>

                <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                    {roles.reduce(
                        (sum, role) => sum + role.permissions.length,
                        0
                    )}
                </h2>

            </div>

            <div className="lg:col-span-2">

                <input
                    type="text"
                    placeholder="🔍 Search role..."
                    className="h-full w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 shadow-sm transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none"
                />

            </div>

        </div>

        {/* ================= TABLE CARD ================= */}

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

            {/* Card Header */}

            <div className="border-b bg-slate-50 px-6 py-5">

                <h2 className="text-xl font-bold text-slate-800">
                    Roles List
                </h2>

                <p className="text-sm text-slate-500">
                    View, edit and manage application roles.
                </p>

            </div>

            {/* Responsive Table */}

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-slate-100">

                        <tr className="text-sm font-semibold uppercase tracking-wider text-slate-600">

                            <th className="px-6 py-4 text-left">
                                #
                            </th>

                            <th className="px-6 py-4 text-left">
                                Role Name
                            </th>

                            <th className="px-6 py-4 text-left">
                                Permissions
                            </th>

                            <th className="px-6 py-4 text-center">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {roles.length > 0 ? (

                            roles.map((role, index) => (

                                <tr
                                    key={role.id}
                                    className="border-t transition hover:bg-indigo-50"
                                >

                                    <td className="px-6 py-5 font-semibold text-slate-600">
                                        {index + 1}
                                    </td>

                                    <td className="px-6 py-5">

                                        <div className="flex items-center gap-3">

                                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">

                                                {role.name.charAt(0).toUpperCase()}

                                            </div>

                                            <div>

                                                <h3 className="font-semibold text-slate-800">
                                                    {role.name}
                                                </h3>

                                                <p className="text-xs text-slate-500">
                                                    System Role
                                                </p>

                                            </div>

                                        </div>

                                    </td>

                                    <td className="px-6 py-5">

                                        {role.permissions.length > 0 ? (

                                            <div className="flex flex-wrap gap-2">

                                                {role.permissions.map(
                                                    (permission) => (

                                                        <span
                                                            key={permission.id}
                                                            className="rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 px-3 py-1 text-xs font-semibold text-blue-700"
                                                        >
                                                            {permission.name}
                                                        </span>

                                                    )
                                                )}

                                            </div>

                                        ) : (

                                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
                                                No Permissions
                                            </span>

                                        )}

                                    </td>

                                    <td className="px-6 py-5">

                                        <div className="flex justify-center gap-3">

                                            <Link
                                                href={edit.url(role.id)}
                                                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
                                            >
                                                ✏ Edit
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    deleteRole(role.id)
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

                                    <div className="flex flex-col items-center">

                                        <div className="mb-4 text-6xl">
                                            📂
                                        </div>

                                        <h3 className="text-xl font-semibold text-slate-700">
                                            No Roles Found
                                        </h3>

                                        <p className="mt-2 text-slate-500">
                                            Create your first role to get started.
                                        </p>

                                        <Link
                                            href={create().url}
                                            className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
                                        >
                                            ➕ Create Role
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

Index.layout = {
    breadcrumbs: [
        {
            title: 'Roles',
            href: index(),
        },
    ],
};
