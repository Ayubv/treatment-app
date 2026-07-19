import { Head, Link } from '@inertiajs/react';

//import AppLayout from '@/layouts/app-layout';

import {
    create,
    edit,
    index,
} from '../../actions/App/Http/Controllers/UserController';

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
    users: User[];
}

export default function Index({ users }: Props) {
    return (
      <>
    <Head title="ব্যবহারকারী " />

    <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6">

        {/* Header */}

        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 p-8 text-white shadow-xl">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                <div>

                    <h1 className="text-4xl font-bold">
                        User Management
                    </h1>

                    <p className="mt-2 text-indigo-100">
                        Manage users, roles and permissions from one place.
                    </p>

                </div>

                <Link
                    href={create().url}
                    className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-slate-100"
                >
                    ➕ ব্যবহারকারী তৈরি করুন
                </Link>

            </div>

        </div>

        {/* Stats */}

        <div className="grid gap-5 md:grid-cols-3">

            <div className="rounded-2xl border bg-white p-5 shadow">

                <p className="text-sm text-slate-500">
                    Total Users
                </p>

                <h2 className="mt-2 text-3xl font-bold text-indigo-600">
                    {users.length}
                </h2>

            </div>

            <div className="rounded-2xl border bg-white p-5 shadow">

                <p className="text-sm text-slate-500">
                    Active Roles
                </p>

                <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                    {
                        [...new Set(
                            users.flatMap(user =>
                                user.roles.map(role => role.name)
                            )
                        )].length
                    }
                </h2>

            </div>

            <div className="rounded-2xl border bg-white p-5 shadow">

                <input
                    type="text"
                    placeholder="🔍 Search users..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none"
                />

            </div>

        </div>

        {/* Users Table */}

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

            <div className="border-b bg-slate-50 px-6 py-5">

                <h2 className="text-xl font-bold text-slate-800">
                   ব্যবহারকারী
                </h2>

                <p className="text-sm text-slate-500">
                    All registered application users.
                </p>

            </div>

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-slate-100">

                        <tr className="text-sm font-semibold uppercase tracking-wider text-slate-600">

                            <th className="px-6 py-4 text-left">
                                #
                            </th>

                            <th className="px-6 py-4 text-left">
                                User
                            </th>

                            <th className="px-6 py-4 text-left">
                                Email
                            </th>

                            <th className="px-6 py-4 text-left">
                                Roles
                            </th>

                            <th className="px-6 py-4 text-center">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {users.length > 0 ? (

                            users.map((user, index) => (

                                <tr
                                    key={user.id}
                                    className="border-t transition hover:bg-indigo-50"
                                >

                                    <td className="px-6 py-5 font-semibold text-slate-600">

                                        {index + 1}

                                    </td>

                                    <td className="px-6 py-5">

                                        <div className="flex items-center gap-4">

                                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-lg font-bold text-white">

                                                {user.name.charAt(0).toUpperCase()}

                                            </div>

                                            <div>

                                                <h3 className="font-semibold text-slate-800">
                                                    {user.name}
                                                </h3>

                                                <p className="text-xs text-slate-500">
                                                    User ID : #{user.id}
                                                </p>

                                            </div>

                                        </div>

                                    </td>

                                    <td className="px-6 py-5 text-slate-600">

                                        {user.email}

                                    </td>

                                    <td className="px-6 py-5">

                                        <div className="flex flex-wrap gap-2">

                                            {user.roles.length ? (

                                                user.roles.map(role => (

                                                    <span
                                                        key={role.id}
                                                        className="rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 px-3 py-1 text-xs font-semibold text-blue-700"
                                                    >
                                                        {role.name}
                                                    </span>

                                                ))

                                            ) : (

                                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">

                                                    No Role

                                                </span>

                                            )}

                                        </div>

                                    </td>

                                    <td className="px-6 py-5">

                                        <div className="flex justify-center gap-3">

                                            <Link
                                                href={edit.url(user.id)}

                                                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
                                            >
                                                ✏ Edit
                                            </Link>

                                            <button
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
                                    colSpan={5}
                                    className="py-20 text-center"
                                >

                                    <div className="flex flex-col items-center">

                                        <div className="mb-4 text-6xl">
                                            👥
                                        </div>

                                        <h3 className="text-xl font-semibold text-slate-700">
                                            No Users Found
                                        </h3>

                                        <p className="mt-2 text-slate-500">
                                            Create your first user to get started.
                                        </p>

                                        <Link
                                            href={create().url}
                                            className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
                                        >
                                            ➕ Create User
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
            title: 'ব্যবহারকারী (Users)',
            href: index(),
        },
    ],
};
