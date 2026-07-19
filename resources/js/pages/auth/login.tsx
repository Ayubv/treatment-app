import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
//import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Log in" />

<div className="rounded-3xl border border-slate-200 bg-white/95 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-10">
            {/* <PasskeyVerify /> */}

           <Form
    {...store.form()}
    resetOnSuccess={['password']}
    className="space-y-6"
>
    {({ processing, errors }) => (
        <>
            {/* Email */}
            <div className="space-y-2">
                <Label
                    htmlFor="email"
                    className="text-sm font-semibold text-slate-700"
                >
                    Email Address
                </Label>

                <Input
                    id="email"
                    type="email"
                    name="email"
                    required
                    autoFocus
                    autoComplete="email"
                    placeholder="example@email.com"
                    className="
                        h-14
                        rounded-2xl
                        border-slate-300
                        bg-slate-50
                        px-4
                        text-base
                        shadow-sm
                        transition-all
                        duration-300
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-100
                    "
                />

                <InputError message={errors.email} />
            </div>

            {/* Password */}
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <Label
                        htmlFor="password"
                        className="text-sm font-semibold text-slate-700"
                    >
                        Password
                    </Label>

                    {canResetPassword && (
                        <TextLink
                            href={request()}
                            className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                        >
                            Forgot Password?
                        </TextLink>
                    )}
                </div>

                <PasswordInput
                    id="password"
                    name="password"
                    required
                    autoComplete="current-password"
                    placeholder="••••••••••••"
                    className="
                        h-14
                        rounded-2xl
                        border-slate-300
                        bg-slate-50
                        px-4
                        text-base
                        shadow-sm
                        transition-all
                        duration-300
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-100
                    "
                />

                <InputError message={errors.password} />
            </div>

            {/* Remember */}
            <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                    <Checkbox
                        id="remember"
                        name="remember"
                    />

                    <Label
                        htmlFor="remember"
                        className="text-sm text-slate-600"
                    >
                        Remember Me
                    </Label>
                </div>
            </div>

            {/* Login Button */}
            <Button
                type="submit"
                disabled={processing}
                data-test="login-button"
                className="
                    mt-4
                    h-14
                    w-full
                    rounded-2xl
                    bg-gradient-to-r
                    from-emerald-600
                    to-green-500
                    text-lg
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-emerald-300/40
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:shadow-xl
                    hover:shadow-emerald-400/40
                    active:translate-y-0
                "
            >
                {processing ? (
                    <>
                        <Spinner />
                        <span className="ml-2">
                            Signing In...
                        </span>
                    </>
                ) : (
                    "Sign In"
                )}
            </Button>

            {/* Divider */}
            <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                </div>

                <div className="relative flex justify-center">
                    <span className="bg-white px-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                        New Here?
                    </span>
                </div>
            </div>

            {/* Register */}
            <div className="text-center text-sm text-slate-500">
                Don't have an account?

                <TextLink
                    href={register()}
                    className="ml-2 font-semibold text-emerald-600 hover:text-emerald-700"
                >
                    Create Account
                </TextLink>
            </div>
        </>
    )}
</Form>

 </div>
            {status && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Log in to your account',
    description: 'Enter your email and password below to log in',
};
