import { Form } from '@inertiajs/react';
import { useRef } from 'react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
//import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export default function DeleteUser() {
    const passwordInput = useRef<HTMLInputElement>(null);

    return (
       <div className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50 via-white to-red-50 shadow-xl dark:border-red-900/30 dark:from-red-950/20 dark:via-slate-900 dark:to-slate-900">

    {/* Header */}
    <div className="border-b border-red-100 p-8 dark:border-red-800/30">

        <div className="flex items-start gap-5">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 shadow-md dark:bg-red-900/40">

                <svg
                    className="h-8 w-8 text-red-600 dark:text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7L5 7M10 11V17M14 11V17M6 7L7 20C7 20.5523 7.44772 21 8 21H16C16.5523 21 17 20.5523 17 20L18 7M9 7V4C9 3.44772 9.44772 3 10 3H14C14.5523 3 15 3.44772 15 4V7"
                    />
                </svg>

            </div>

            <div>

                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Delete Account
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
                    Permanently delete your account and all associated data.
                    This action cannot be reversed. Please proceed carefully.
                </p>

            </div>

        </div>

    </div>

    {/* Warning */}
    <div className="space-y-6 p-8">

        <div className="rounded-2xl border border-red-200 bg-red-100/70 p-6 dark:border-red-900 dark:bg-red-900/20">

            <div className="flex items-start gap-4">

                <div className="mt-1">

                    <svg
                        className="h-6 w-6 text-red-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v4m0 4h.01M10.29 3.86l-8 14A1 1 0 003.17 19h17.66a1 1 0 00.88-1.5l-8-14a1 1 0 00-1.76 0z"
                        />
                    </svg>

                </div>

                <div>

                    <h3 className="font-semibold text-red-700 dark:text-red-300">
                        Warning
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-red-600 dark:text-red-400">
                        Deleting your account will permanently remove all your
                        profile information, settings, permissions, and related
                        data. This action cannot be undone.
                    </p>

                </div>

            </div>

        </div>

        {/* Delete Button */}

        <Dialog>

            <DialogTrigger asChild>

                <Button
                    variant="destructive"
                    size="lg"
                    className="rounded-xl px-8 py-6 text-base font-semibold shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-red-500/30"
                >
                    🗑 Delete My Account
                </Button>

            </DialogTrigger>

            <DialogContent className="max-w-lg rounded-3xl border-0 p-0 shadow-2xl">

                <div className="bg-gradient-to-r from-red-600 to-red-500 p-8 text-white rounded-t-3xl">

                    <DialogTitle className="text-2xl font-bold">
                        Confirm Account Deletion
                    </DialogTitle>

                    <DialogDescription className="mt-2 text-red-100">
                        This action is permanent and cannot be undone.
                    </DialogDescription>

                </div>

                <div className="space-y-6 p-8">

                    <div className="rounded-xl border border-red-100 bg-red-50 p-5 dark:border-red-900 dark:bg-red-900/20">

                        <p className="text-sm leading-7 text-red-700 dark:text-red-300">

                            Please enter your password to verify your identity
                            before deleting your account.

                        </p>

                    </div>

                    <Form
                        {...ProfileController.destroy.form()}
                        options={{
                            preserveScroll: true,
                        }}
                        onError={() => passwordInput.current?.focus()}
                        resetOnSuccess
                        className="space-y-6"
                    >
                        {({
                            resetAndClearErrors,
                            processing,
                            errors,
                        }) => (
                            <>

                                <div className="space-y-2">

                                    <Label htmlFor="password">
                                        Password
                                    </Label>

                                    <PasswordInput
                                        id="password"
                                        ref={passwordInput}
                                        name="password"
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        className="h-12 rounded-xl"
                                    />

                                    <InputError
                                        message={errors.password}
                                    />

                                </div>

                                <DialogFooter className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                                    <DialogClose asChild>

                                        <Button
                                            variant="outline"
                                            className="rounded-xl"
                                            onClick={() =>
                                                resetAndClearErrors()
                                            }
                                        >
                                            Cancel
                                        </Button>

                                    </DialogClose>

                                    <Button
                                        variant="destructive"
                                        disabled={processing}
                                        className="rounded-xl shadow-lg transition hover:shadow-red-500/30"
                                        asChild
                                    >
                                        <button type="submit">

                                            {processing
                                                ? "Deleting..."
                                                : "Delete Permanently"}

                                        </button>
                                    </Button>

                                </DialogFooter>

                            </>
                        )}
                    </Form>

                </div>

            </DialogContent>

        </Dialog>

    </div>

</div>
    );
}
