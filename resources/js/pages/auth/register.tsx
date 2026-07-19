import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    return (
      <>
    <Head title="Register" />

    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_25px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-10">

       
        <Form
            {...store.form()}
            resetOnSuccess={['password', 'password_confirmation']}
            disableWhileProcessing
            className="space-y-6"
        >
            {({ processing, errors }) => (
                <>
                    {/* Name */}
                    <div className="space-y-2">
                        <Label
                            htmlFor="name"
                            className="text-sm font-semibold text-slate-700"
                        >
                            Full Name
                        </Label>

                        <Input
                            id="name"
                            type="text"
                            required
                            autoFocus
                            autoComplete="name"
                            name="name"
                            placeholder="John Doe"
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

                        <InputError message={errors.name} />
                    </div>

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
                            required
                            autoComplete="email"
                            name="email"
                            placeholder="email@example.com"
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
                        <Label
                            htmlFor="password"
                            className="text-sm font-semibold text-slate-700"
                        >
                            Password
                        </Label>

                        <PasswordInput
                            id="password"
                            required
                            autoComplete="new-password"
                            name="password"
                            placeholder="••••••••••••"
                            passwordrules={passwordRules}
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

                    {/* Confirm Password */}
                    <div className="space-y-2">
                        <Label
                            htmlFor="password_confirmation"
                            className="text-sm font-semibold text-slate-700"
                        >
                            Confirm Password
                        </Label>

                        <PasswordInput
                            id="password_confirmation"
                            required
                            autoComplete="new-password"
                            name="password_confirmation"
                            placeholder="••••••••••••"
                            passwordrules={passwordRules}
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

                        <InputError
                            message={errors.password_confirmation}
                        />
                    </div>

                    {/* Register Button */}
                    <Button
                        type="submit"
                        disabled={processing}
                        data-test="register-user-button"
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
                                    Creating Account...
                                </span>
                            </>
                        ) : (
                            "Create Account"
                        )}
                    </Button>

                    {/* Divider */}
                    <div className="relative py-2">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200"></div>
                        </div>

                        <div className="relative flex justify-center">
                            <span className="bg-white px-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                                Already Registered?
                            </span>
                        </div>
                    </div>

                    {/* Login */}
                    <div className="text-center text-sm text-slate-500">
                        Already have an account?

                        <TextLink
                            href={login()}
                            className="ml-2 font-semibold text-emerald-600 transition hover:text-emerald-700"
                        >
                            Sign In
                        </TextLink>
                    </div>
                </>
            )}
        </Form>

    </div>
</>
    );
}

Register.layout = {
    title: 'Create an account',
    description: 'Enter your details below to create your account',
};
