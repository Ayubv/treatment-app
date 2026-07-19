import { Form, Head } from '@inertiajs/react';
import {
    index as confirmOptions,
    store as confirmStore,
} from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/password/confirm';

export default function ConfirmPassword() {
    return (
      <>
    <Head title="Confirm Password" />

    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50 px-4 py-10 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">

        <div className="w-full max-w-lg">

            {/* Card */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">

                {/* Header */}

                <div className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 px-8 py-10 text-center text-white">

                    <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur">

                        <svg
                            className="h-10 w-10"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 11V7a4 4 0 118 0v4M5 11h14v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8z"
                            />
                        </svg>

                    </div>

                    <h1 className="text-3xl font-bold">
                        Confirm Your Password
                    </h1>

                    <p className="mt-3 text-emerald-100">
                        Please verify your identity before continuing.
                    </p>

                </div>

                {/* Body */}

                <div className="space-y-8 p-8">

                    {/* Passkey */}

                    <PasskeyVerify
                        routes={{
                            options: confirmOptions(),
                            submit: confirmStore(),
                        }}
                        label="🔑 Continue with Passkey"
                        loadingLabel="Confirming..."
                        separator="Or use your password"
                    />

                    <Form
                        {...store.form()}
                        resetOnSuccess={["password"]}
                        className="space-y-6"
                    >
                        {({ processing, errors }) => (
                            <>

                                {/* Password */}

                                <div>

                                    <Label
                                        htmlFor="password"
                                        className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                                    >
                                        Password
                                    </Label>

                                    <PasswordInput
                                        id="password"
                                        name="password"
                                        autoFocus
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        className="h-12 rounded-xl border-slate-300 transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-800"
                                    />

                                    <InputError
                                        className="mt-2"
                                        message={errors.password}
                                    />

                                </div>

                                {/* Button */}

                                <Button
                                    disabled={processing}
                                    className="
                                        h-12
                                        w-full
                                        rounded-xl
                                        bg-gradient-to-r
                                        from-emerald-600
                                        to-green-500
                                        text-base
                                        font-semibold
                                        shadow-lg
                                        transition-all
                                        duration-300
                                        hover:-translate-y-1
                                        hover:shadow-emerald-400/40
                                    "
                                    data-test="confirm-password-button"
                                >

                                    {processing ? (
                                        <>

                                            <Spinner />

                                            <span className="ml-2">
                                                Confirming...
                                            </span>

                                        </>
                                    ) : (
                                        <>
                                            🔒 Confirm Password
                                        </>
                                    )}

                                </Button>

                            </>
                        )}
                    </Form>

                </div>

            </div>

        </div>

    </div>

</>
    );
}

ConfirmPassword.layout = {
    title: 'Confirm password',
    description:
        'This is a secure area of the application. Please confirm your password before continuing.',
};
