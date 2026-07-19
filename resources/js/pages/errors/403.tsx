import { Head } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldAlert, LockKeyhole, X } from 'lucide-react';
import { useState } from 'react';

export default function Error403() {
    const [show403, setShow403] = useState(true);

    return (
        <>
            <Head title="403 • Access Denied" />

            <AnimatePresence>
                {show403 && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm"
                        />

                        {/* Dialog */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: -25 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: -25 }}
                            transition={{ duration: 0.25 }}
                            className="fixed top-1/2 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white shadow-2xl"
                        >
                            {/* Header */}
                            <div className="relative bg-gradient-to-r from-red-600 via-red-500 to-rose-500 px-6 py-5 text-center text-white">
                                <button
                                    onClick={() => setShow403(false)}
                                    className="absolute top-3 right-3 rounded-full bg-white/20 p-1.5 transition hover:bg-white/30"
                                >
                                    <X className="h-4 w-4" />
                                </button>

                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 backdrop-blur">
                                    <ShieldAlert className="h-8 w-8" />
                                </div>

                                <h2 className="mt-3 text-2xl font-bold">
                                    Access Denied
                                </h2>

                                <p className="mt-1 text-sm text-red-100">
                                    You don't have permission to perform this
                                    action.
                                </p>
                            </div>

                            {/* Body */}
                            <div className="space-y-5 px-6 py-5">
                                <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
                                    <LockKeyhole className="mt-0.5 h-5 w-5 text-amber-600" />

                                    <div>
                                        <h4 className="font-semibold text-amber-700">
                                            Permission Required
                                        </h4>

                                        <p className="mt-1 text-sm text-slate-600">
                                            Your current account doesn't have
                                            sufficient privileges to access this
                                            feature. Please contact your
                                            administrator.
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setShow403(false)}
                                    className="w-full rounded-xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700"
                                >
                                    Close
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
