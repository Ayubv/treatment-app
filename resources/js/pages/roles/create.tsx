import { Head, Link, useForm } from "@inertiajs/react";

import type { FormEventHandler } from "react";



import {
    index,
    store,
} from "@/actions/App/Http/Controllers/RoleController";

interface RoleForm {
    name: string;
    permissions: number[];
}


interface Permission {
    id: number;
    name: string;
}

interface Props {
    permissions: Permission[];
}







export default function Create({ permissions }: Props) {
   const { data, setData, post, processing, errors } =
    useForm<RoleForm>({
        name: "",
        permissions: [],
    });

    const submit: FormEventHandler = (e) => {
    e.preventDefault();

    console.log(data);

    post(store().url);
};

    return (
      <>
    <Head title="Create Role" />

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">

        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">

            {/* Hero */}

            <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 shadow-2xl">

                <div className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
                            Role Management
                        </span>

                        <h1 className="mt-4 text-4xl font-bold text-white">
                            Create Role
                        </h1>

                        <p className="mt-3 max-w-2xl text-emerald-100">
                            Create a new role and assign permissions to control
                            user access across your application.
                        </p>

                    </div>

                    <div className="hidden lg:flex">

                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/15 text-6xl backdrop-blur">
                            🛡️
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
                        Role Information
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        Fill in the details below to create a new system role.
                    </p>

                </div>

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
                            placeholder="Example: Administrator"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-100"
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
                                Assign Permissions
                            </label>

                            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                                {data.permissions.length} Selected
                            </span>

                        </div>

                        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:grid-cols-2 lg:grid-cols-3">

                            {permissions.map((permission) => (

                                <label
                                    key={permission.id}
                                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-emerald-500 hover:bg-emerald-50"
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
                                        className="h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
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
                        className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {processing ? "Creating Role..." : "Create Role"}
                    </button>

                </div>

            </form>

        </div>

    </div>
</>
    );
}

Create.layout = {
    breadcrumbs: [
        {
            title: 'Create Roles',
            href: index(),
        },
    ],
};