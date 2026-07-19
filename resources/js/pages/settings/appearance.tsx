import { Head } from '@inertiajs/react';
import AppearanceTabs from '@/components/appearance-tabs';

import { edit as editAppearance } from '@/routes/appearance';

export default function Appearance() {
    return (
       <>
    <Head title="Appearance Settings" />

    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 p-8 text-white shadow-xl">

            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                <div>

                    <h1 className="text-3xl font-bold tracking-tight">
                        🎨 Appearance Settings
                    </h1>

                    <p className="mt-2 max-w-2xl text-emerald-100">
                        Customize the appearance of your dashboard.
                        Switch between Light, Dark and System themes
                        for the best viewing experience.
                    </p>

                </div>

                <div className="hidden h-24 w-24 items-center justify-center rounded-3xl bg-white/20 backdrop-blur md:flex">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-12 w-12"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364-.707-.707M6.343 6.343l-.707-.707m12.728 0-.707.707M6.343 17.657l-.707.707"
                        />
                    </svg>

                </div>

            </div>

        </div>

        {/* Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">

            <div className="border-b border-slate-200 bg-slate-50 px-8 py-6 dark:border-slate-800 dark:bg-slate-950">

                <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                    Theme Preferences
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Choose how the application looks on your device.
                </p>

            </div>

            <div className="p-8">

                <AppearanceTabs />

            </div>

        </div>

        {/* Tips */}
        <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900 dark:bg-emerald-950/20">

            <div className="flex gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white shadow">

                    💡

                </div>

                <div>

                    <h3 className="font-semibold text-slate-800 dark:text-white">
                        Theme Tips
                    </h3>

                    <ul className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-400">

                        <li>• Light Mode provides a bright and clean workspace.</li>

                        <li>• Dark Mode reduces eye strain in low-light environments.</li>

                        <li>• System Mode automatically follows your device settings.</li>

                    </ul>

                </div>

            </div>

        </div>

    </div>
</>
    );
}

Appearance.layout = {
    breadcrumbs: [
        {
            title: 'Appearance settings',
            href: editAppearance(),
        },
    ],
};
