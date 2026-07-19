import { Head, Link, useForm } from '@inertiajs/react';

import type { FormEventHandler } from 'react';


import { store,index } from '@/actions/App/Http/Controllers/UserController';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
//import AppLayout from '@/layouts/app-layout';

interface Role {
    id: number;
    name: string;
}

interface Props {
    roles: Role[];
}

export default function Create({ roles }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'user',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(store().url, {
            onSuccess: () => {
                // সফল হলে যা করতে চাও
            },
            onError: (errors) => {
                console.log(errors);
            },
        });
    };

    return (
      <>
    <Head title="Create User" />

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 p-4 md:p-8">

        <div className="mx-auto max-w-4xl">

            {/* Header */}
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

                <div>
                    <h1 className="text-4xl font-bold tracking-tight text-slate-800">
                        নতুন ব্যবহারকারী তৈরি করুন
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Add a new administrator or system user.
                    </p>
                </div>

                <Link href={index().url}>
                    <Button
                        variant="outline"
                        className="rounded-xl px-6 shadow-sm"
                    >
                        ← Back to Users
                    </Button>
                </Link>

            </div>

            <Card className="overflow-hidden rounded-3xl border-0 bg-white shadow-2xl shadow-slate-200/60">

                {/* Top Accent */}
                <div className="h-2 bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500" />

                <CardHeader className="border-b bg-slate-50/70 px-8 py-6">

                    <CardTitle className="text-2xl font-bold text-slate-800">
                        User Information
                    </CardTitle>

                    <p className="text-sm text-slate-500">
                        Fill in the details below to create a new user account.
                    </p>

                </CardHeader>

                <CardContent className="p-8">

                    <form onSubmit={submit} className="space-y-8">

                        <div className="grid gap-6 md:grid-cols-2">

                            {/* Name */}
                            <div>
                                <Label className="mb-2 block font-semibold">
                                    Full Name
                                </Label>

                                <Input
                                    placeholder="John Doe"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    className="h-12 rounded-xl border-slate-300 shadow-sm transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                />

                                {errors.name && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <Label className="mb-2 block font-semibold">
                                    Email Address
                                </Label>

                                <Input
                                    type="email"
                                    placeholder="john@example.com"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    className="h-12 rounded-xl border-slate-300 shadow-sm transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                />

                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <Label className="mb-2 block font-semibold">
                                    Password
                                </Label>

                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    className="h-12 rounded-xl border-slate-300 shadow-sm transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                />

                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Role */}
                            <div>
                                <Label className="mb-2 block font-semibold">
                                    User Role
                                </Label>

                                <select
                                    value={data.role}
                                    onChange={(e) =>
                                        setData("role", e.target.value)
                                    }
                                    className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 shadow-sm transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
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

                        </div>

                        {/* Footer */}
                        <div className="flex flex-col-reverse gap-4 border-t pt-8 sm:flex-row sm:justify-end">

                            <Link href={index().url}>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="h-12 w-full rounded-xl px-8 sm:w-auto"
                                >
                                    Cancel
                                </Button>
                            </Link>

                            <Button
                                type="submit"
                                disabled={processing}
                                className="h-12 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 px-8 text-white shadow-lg shadow-emerald-300 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-400/40 sm:w-auto"
                            >
                                {processing
                                    ? "Creating User..."
                                    : "✓ Create User"}
                            </Button>

                        </div>

                    </form>

                </CardContent>

            </Card>

        </div>

    </div>

</>
    );
}
Create.layout = {
    breadcrumbs: [
        {
            title: 'নতুন ব্যবহারকারী তৈরি করুন',
            href: index(),
        },
    ],
};