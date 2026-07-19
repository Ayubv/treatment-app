import { Form, Head, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/delete-user';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';
import type { Auth } from '@/types';

type PageProps = {
    auth: Auth;
};

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<PageProps>().props;

    return (
      <>
    <Head title="Profile Settings" />

    <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div className="mb-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 p-8 text-white shadow-2xl">

            <div className="flex flex-col items-center gap-6 md:flex-row">

                {/* Avatar */}
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/30 bg-white/20 text-5xl font-bold backdrop-blur">
                    {auth.user.name.charAt(0).toUpperCase()}
                </div>

                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-4xl font-bold">
                        Profile Settings
                    </h1>

                    <p className="mt-3 max-w-2xl text-emerald-100">
                        Update your personal information, email address and
                        account preferences securely.
                    </p>
                </div>

            </div>

        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

            <div className="border-b bg-slate-50 px-8 py-6">

                <Heading
                    variant="small"
                    title="Personal Information"
                    description="Keep your profile information accurate and up to date."
                />

            </div>

            <div className="p-8">

                <Form
                    {...ProfileController.update.form()}
                    options={{
                        preserveScroll: true,
                    }}
                    className="space-y-8"
                >
                    {({ processing, errors }) => (
                        <>

                            {/* Name */}
                            <div>

                                <Label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Full Name
                                </Label>

                                <Input
                                    id="name"
                                    name="name"
                                    defaultValue={auth.user.name}
                                    required
                                    autoComplete="name"
                                    placeholder="Enter your full name"
                                    className="h-12 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-200"
                                />

                                <InputError
                                    className="mt-2"
                                    message={errors.name}
                                />

                            </div>

                            {/* Email */}
                            <div>

                                <Label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Email Address
                                </Label>

                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    defaultValue={auth.user.email}
                                    required
                                    autoComplete="username"
                                    placeholder="example@email.com"
                                    className="h-12 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-200"
                                />

                                <InputError
                                    className="mt-2"
                                    message={errors.email}
                                />

                            </div>

                            {/* Email Verification */}
                            {mustVerifyEmail &&
                                auth.user.email_verified_at === null && (

                                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">

                                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                                            <div>

                                                <h3 className="font-semibold text-amber-800">
                                                    Email Verification Required
                                                </h3>

                                                <p className="mt-1 text-sm text-amber-700">
                                                    Your email address has not been verified yet.
                                                </p>

                                            </div>

                                            <Link
                                                href={send()}
                                                as="button"
                                                className="rounded-xl bg-amber-500 px-5 py-2.5 font-medium text-white transition hover:bg-amber-600"
                                            >
                                                Resend Verification
                                            </Link>

                                        </div>

                                        {status === "verification-link-sent" && (
                                            <div className="mt-4 rounded-xl border border-green-200 bg-green-100 px-4 py-3 text-sm font-medium text-green-700">
                                                ✅ Verification email sent successfully.
                                            </div>
                                        )}

                                    </div>

                                )}

                            {/* Save Button */}
                            <div className="flex flex-col-reverse gap-4 border-t pt-6 sm:flex-row sm:justify-end">

                                <Button
                                    disabled={processing}
                                    data-test="update-profile-button"
                                    className="h-12 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 px-8 text-base font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-emerald-300/50"
                                >
                                    {processing
                                        ? "Saving..."
                                        : "💾 Save Changes"}
                                </Button>

                            </div>

                        </>
                    )}
                </Form>

            </div>

        </div>

        {/* Delete Account */}
        <div className="mt-10">
            <DeleteUser />
        </div>

    </div>
</>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Profile settings',
            href: edit(),
        },
    ],
};
