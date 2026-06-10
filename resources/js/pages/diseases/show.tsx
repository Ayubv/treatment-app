// 1. External packages first (Enforces ESLint Rule)
import { Head, usePage, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';

import TreatmentController from '../../actions/App/Http/Controllers/TreatmentController';

type DiseaseData = {
    id: number;
    name: string;
    slug: string;
    category: string;
    causes: string;
    advice: string;
};

interface PageProps {
    disease: DiseaseData;
    [key: string]: any;
}

// Global Viewport Threshold configuration
const viewportConfig = {
    once: true,
    amount: 0.1,
} as const;

// Smooth slide up with scale for premium feel
const slideUpVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.92 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
} as const;

// Smooth slide down with scale for headers
const slideDownVariants = {
    hidden: { opacity: 0, y: -30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.7,
            ease: 'easeOut',
        },
    },
} as const;

// Optimized stagger with smooth choreography
const staggerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.1,
            ease: 'easeOut',
        },
    },
} as const;

// Enhanced hover animation for cards
const cardHoverVariants = {
    initial: { y: 0, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
    hover: {
        y: -4,
        boxShadow: '0 20px 25px rgba(0,0,0,0.15)',
        transition: { duration: 0.3, ease: 'easeOut' },
    },
} as const;

export default function Show() {
    const { disease } = usePage<PageProps>().props;
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    // Guard loader in case the component renders before props settle
    if (!disease) {
        return (
            <div className="p-6 text-center font-medium text-gray-500">
                Loading disease details...
            </div>
        );
    }

   const faqs = [
    {
        q: 'রোগ কী?',
        a: 'রোগ হলো এমন একটি অবস্থা যেখানে প্রাণীর স্বাভাবিক শারীরিক কার্যক্রম ব্যাহত হয় এবং স্বাস্থ্যগত সমস্যা দেখা দেয়। রোগ সংক্রমণ, পুষ্টিহীনতা, পরিবেশগত কারণ, বিষক্রিয়া বা জিনগত সমস্যার কারণে হতে পারে।',
    },
    {
        q: 'ভাইরাসজনিত রোগ কী ধরনের রোগ?',
        a: 'ভাইরাসজনিত রোগ হলো এমন সংক্রামক রোগ যা বিভিন্ন ধরনের ভাইরাস দ্বারা সৃষ্টি হয়। এসব রোগ সাধারণত দ্রুত ছড়িয়ে পড়ে এবং অনেক ক্ষেত্রে নির্দিষ্ট চিকিৎসার পরিবর্তে প্রতিরোধমূলক ব্যবস্থা ও টিকাদানের ওপর নির্ভর করতে হয়।',
    },
    {
        q: 'ব্যাকটেরিয়াজনিত রোগ কী ধরনের রোগ?',
        a: 'ব্যাকটেরিয়ার সংক্রমণের কারণে সৃষ্ট রোগকে ব্যাকটেরিয়াজনিত রোগ বলা হয়। এসব রোগের ক্ষেত্রে প্রায়ই অ্যান্টিবায়োটিক চিকিৎসা কার্যকর হতে পারে, তবে অবশ্যই পশু চিকিৎসকের পরামর্শ অনুযায়ী ব্যবহার করতে হবে।',
    },
    {
        q: 'পরজীবীজনিত রোগ কী ধরনের রোগ?',
        a: 'অভ্যন্তরীণ বা বাহ্যিক পরজীবীর আক্রমণে সৃষ্ট রোগকে পরজীবীজনিত রোগ বলা হয়। কৃমি, উকুন, মাইট ও টিকের আক্রমণ এর সাধারণ উদাহরণ।',
    },
    {
        q: 'বিপাকীয় রোগ কী ধরনের রোগ?',
        a: 'শরীরের পুষ্টি, খনিজ, শক্তি বা বিপাক প্রক্রিয়ার ভারসাম্যহীনতার কারণে সৃষ্ট রোগকে বিপাকীয় রোগ বলা হয়। যেমন: মিল্ক ফিভার, কিটোসিস ও হাইপোম্যাগনেসেমিয়া।',
    },
    {
        q: 'প্রজননজনিত রোগ কী ধরনের রোগ?',
        a: 'প্রজননতন্ত্রের সংক্রমণ, হরমোনজনিত সমস্যা অথবা গর্ভধারণ ও প্রসব-সংক্রান্ত জটিলতার কারণে সৃষ্ট রোগকে প্রজননজনিত রোগ বলা হয়।',
    },
    {
        q: 'বিষক্রিয়াজনিত রোগ কী ধরনের রোগ?',
        a: 'বিষাক্ত উদ্ভিদ, রাসায়নিক পদার্থ, দূষিত খাদ্য, কীটনাশক অথবা বিষাক্ত খনিজ গ্রহণের ফলে সৃষ্ট রোগকে বিষক্রিয়াজনিত রোগ বলা হয়।',
    },
    {
        q: 'ভাইরাসজনিত রোগ কেন দ্রুত ছড়িয়ে পড়ে?',
        a: 'ভাইরাস আক্রান্ত প্রাণীর শরীরে দ্রুত বংশবিস্তার করে এবং লালা, শ্বাস-প্রশ্বাস, রক্ত, মল-মূত্র ও সরাসরি সংস্পর্শের মাধ্যমে অন্য প্রাণীতে সহজেই ছড়িয়ে পড়তে পারে।',
    },
    {
        q: 'ব্যাকটেরিয়াজনিত রোগ কীভাবে ছড়ায়?',
        a: 'দূষিত খাদ্য, পানি, অপরিষ্কার পরিবেশ, ক্ষতস্থান এবং আক্রান্ত প্রাণীর সংস্পর্শের মাধ্যমে ব্যাকটেরিয়াজনিত রোগ ছড়াতে পারে।',
    },
    {
        q: 'রোগের সাধারণ লক্ষণ কী কী?',
        a: 'জ্বর, ক্ষুধামন্দা, দুর্বলতা, ওজন কমে যাওয়া, কাশি, শ্বাসকষ্ট, ডায়রিয়া, নাক বা চোখ দিয়ে স্রাব এবং উৎপাদনশীলতা কমে যাওয়া রোগের সাধারণ লক্ষণ।',
    },
    {
        q: 'কোন লক্ষণ দেখা দিলে দ্রুত পশু চিকিৎসকের পরামর্শ নেওয়া উচিত?',
        a: 'উচ্চ জ্বর, খাওয়া বন্ধ করে দেওয়া, তীব্র শ্বাসকষ্ট, রক্তক্ষরণ, খিঁচুনি, দাঁড়াতে না পারা অথবা হঠাৎ মৃত্যু ঘটলে দ্রুত পশু চিকিৎসকের সঙ্গে যোগাযোগ করা উচিত।',
    },
    {
        q: 'রোগ প্রতিরোধে টিকাদান কতটা গুরুত্বপূর্ণ?',
        a: 'টিকাদান গবাদিপশুকে বিভিন্ন মারাত্মক সংক্রামক রোগ থেকে সুরক্ষা দেয় এবং খামারে রোগের প্রাদুর্ভাব কমাতে গুরুত্বপূর্ণ ভূমিকা পালন করে।',
    },
    {
        q: 'খামারে বায়োসিকিউরিটি কী?',
        a: 'বায়োসিকিউরিটি হলো এমন কিছু প্রতিরোধমূলক ব্যবস্থা যা খামারে রোগ প্রবেশ ও বিস্তার রোধ করতে সাহায্য করে।',
    },
    {
        q: 'খামারে বায়োসিকিউরিটি কীভাবে বজায় রাখা যায়?',
        a: 'নিয়মিত জীবাণুনাশক ব্যবহার, খামার পরিষ্কার রাখা, নতুন প্রাণীকে কোয়ারেন্টাইনে রাখা এবং রোগাক্রান্ত প্রাণীকে আলাদা রাখা বায়োসিকিউরিটির গুরুত্বপূর্ণ অংশ।',
    },
    {
        q: 'রোগাক্রান্ত প্রাণীকে কেন আলাদা রাখতে হয়?',
        a: 'রোগাক্রান্ত প্রাণীকে আলাদা রাখলে সংক্রমণ অন্য সুস্থ প্রাণীর মধ্যে ছড়িয়ে পড়ার ঝুঁকি কমে যায়।',
    },
    {
        q: 'খাদ্য ও পানির মান রোগ প্রতিরোধে কী ভূমিকা রাখে?',
        a: 'বিশুদ্ধ পানি এবং পুষ্টিকর খাদ্য প্রাণীর রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি করে এবং অনেক সংক্রমণ ও বিপাকীয় রোগ প্রতিরোধে সহায়তা করে।',
    },
    {
        q: 'রোগের সময় খাদ্য ব্যবস্থাপনা কেমন হওয়া উচিত?',
        a: 'সহজপাচ্য, পুষ্টিকর খাদ্য এবং পর্যাপ্ত বিশুদ্ধ পানি সরবরাহ করতে হবে। প্রয়োজনে ভিটামিন ও খনিজ সম্পূরক দেওয়া যেতে পারে।',
    },
    {
        q: 'খামারের পরিচ্ছন্নতা কেন গুরুত্বপূর্ণ?',
        a: 'পরিষ্কার-পরিচ্ছন্ন খামার রোগজীবাণুর বৃদ্ধি কমায় এবং সংক্রামক রোগের ঝুঁকি উল্লেখযোগ্যভাবে হ্রাস করে।',
    },
    {
        q: 'রোগ শনাক্তকরণে নিয়মিত পর্যবেক্ষণ কেন জরুরি?',
        a: 'প্রাণীর আচরণ, খাদ্য গ্রহণ, দুধ উৎপাদন এবং শারীরিক অবস্থার নিয়মিত পর্যবেক্ষণ রোগ দ্রুত শনাক্ত করতে সাহায্য করে।',
    },
    {
        q: 'খামারে নতুন প্রাণী আনার সময় কী সতর্কতা অবলম্বন করা উচিত?',
        a: 'নতুন প্রাণীকে কমপক্ষে ১৪-২১ দিন আলাদা রেখে পর্যবেক্ষণ করা উচিত এবং প্রয়োজনীয় টিকা ও স্বাস্থ্য পরীক্ষা নিশ্চিত করতে হবে।',
    },
];


    return (
        <>
            <Head title={`${disease.name} - Detailed Analytics`} />

            <div className="space-y-10 pb-12">
                {/* 1. RESPONSIVE HERO SECTION (Slides Down smoothly on Mount) */}
                <motion.section
                    variants={slideDownVariants}
                    initial="hidden"
                    animate="visible"
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)]" />
                    <div className="relative mx-auto max-w-5xl space-y-6 px-6 py-12 text-center md:px-12 md:py-20 lg:py-24">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-indigo-300 uppercase backdrop-blur-sm">
                            Clinical Database Profile
                        </span>
                        <h1 className="text-3xl font-black tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-5xl">
                            {disease.name}
                        </h1>
                        <p className="mx-auto max-w-2xl text-base leading-relaxed font-normal text-slate-300 md:text-lg">
                            Access real-time symptoms tracking, clinical
                            biosecurity advice, and localized outbreak mapping
                            data structures for regional livestock health
                            management.
                        </p>
                    </div>
                </motion.section>

                {/* MAIN BACK-CONTAINER ACTION ROW */}
                <motion.div
                    variants={slideUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex w-full items-center justify-between gap-4 border-b border-gray-100 pb-4"
                >
                    <Link
                        href={TreatmentController.index()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-gray-600 uppercase shadow-sm transition-all hover:bg-gray-50 hover:text-gray-900"
                    >
                        <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        Back to Dashboard
                    </Link>

                    <span className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase shadow-xs">
                        <span className="font-medium text-blue-500">
                            রোগের ধরন:
                        </span>{' '}
                        {disease.category}
                    </span>
                </motion.div>

                {/* 2. CUSTOM DISEASES DEFINITION SECTION */}
                <motion.section
                    variants={staggerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="grid gap-6 md:grid-cols-2"
                >
                    <motion.div
                        variants={cardHoverVariants}
                        whileHover={{ y: -2, transition: { duration: 0.3 } }}
                        className="group flex flex-col gap-4 rounded-xl border border-gray-200/80 bg-white p-6 shadow-sm transition-all hover:shadow-lg"
                    >
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-800">
                                Causes / কারণসমূহ
                            </h3>
                        </div>
                        <p className="pl-1 text-sm leading-relaxed whitespace-pre-line text-gray-600 md:text-base">
                            {disease.causes}
                        </p>
                    </motion.div>

                    <motion.div
                        variants={slideUpVariants}
                        whileHover={{ y: -2, transition: { duration: 0.3 } }}
                        className="group flex flex-col gap-4 rounded-xl border border-gray-200/80 bg-white p-6 shadow-sm transition-all hover:shadow-lg"
                    >
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-800">
                                Advice / পরামর্শ
                            </h3>
                        </div>
                        <p className="pl-1 text-sm leading-relaxed whitespace-pre-line text-gray-600 md:text-base">
                            {disease.advice}
                        </p>
                    </motion.div>
                </motion.section>

                {/* 3. CARD GRID 3 SECTION */}
                <motion.section
                    variants={staggerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="space-y-4"
                >
                    <h2 className="text-xl font-extrabold tracking-tight text-gray-900">
                        Clinical Support Metrics
                    </h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <motion.div
                            variants={slideUpVariants}
                            className="space-y-2 rounded-xl border border-gray-100 bg-white p-6 shadow-xs"
                        >
                            <div className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
                                Metric Node Alpha
                            </div>
                            <h4 className="text-2xl font-black text-gray-900">
                                Vector Risk
                            </h4>
                            <p className="text-sm text-gray-500">
                                Estimates regional biological vectors or
                                parasite pressure variants affecting the
                                surrounding farm grids.
                            </p>
                        </motion.div>

                        <motion.div
                            variants={slideUpVariants}
                            className="space-y-2 rounded-xl border border-gray-100 bg-white p-6 shadow-xs"
                        >
                            <div className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
                                Metric Node Beta
                            </div>
                            <h4 className="text-2xl font-black text-gray-900">
                                Quarantine Span
                            </h4>
                            <p className="text-sm text-gray-500">
                                Standard bio-containment periods require window
                                margins varying from 14 to 28 days for
                                observation parameters.
                            </p>
                        </motion.div>

                        <motion.div
                            variants={slideUpVariants}
                            className="space-y-2 rounded-xl border border-gray-100 bg-white p-6 shadow-xs"
                        >
                            <div className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
                                Metric Node Gamma
                            </div>
                            <h4 className="text-2xl font-black text-gray-900">
                                Treatment Cost
                            </h4>
                            <p className="text-sm text-gray-500">
                                Resource index markers reflect comparative
                                medication and veterinary resource requirements
                                levels.
                            </p>
                        </motion.div>
                    </div>
                </motion.section>

                {/* 4. BANGLADESH RELATED DISEASES & TEXT BOARD */}
                <div className="space-y-6">
                    {/* Grid wrapper for localized cards with smooth individual staggered entry */}
                    <motion.div
                        variants={staggerContainerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportConfig}
                        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                    >
                        {/* 🐄 Title block header */}
                        <motion.div
                            variants={slideUpVariants}
                            className="col-span-full rounded-2xl border border-rose-100 bg-rose-50/40 p-6"
                        >
                            <div className="flex items-center gap-3">
                                <span className="h-3 w-3 animate-pulse rounded-full bg-rose-600"></span>
                                <h2 className="text-2xl font-bold text-rose-900">
                                    🐄 গবাদিপশুর রোগ ব্যবস্থাপনা
                                </h2>
                            </div>
                        </motion.div>

                        {/* Health definitions card */}
                        <motion.div
                            variants={slideUpVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20,
                                },
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <h3 className="mb-3 text-xl font-bold text-gray-800">
                                ❤️ স্বাস্থ্যের সংজ্ঞা
                            </h3>
                            <p className="leading-8 text-gray-700">
                                WHO অনুযায়ী স্বাস্থ্য হলো প্রাণীর সম্পূর্ণ
                                শারীরিক, মানসিক এবং সামাজিক সুস্থতার অবস্থা।
                            </p>
                            <ul className="mt-4 space-y-2 text-gray-700">
                                <li>✓ শারীরিক স্বাস্থ্য (Physical Health)</li>
                                <li>✓ মানসিক স্বাস্থ্য (Mental Health)</li>
                                <li>✓ সামাজিক স্বাস্থ্য (Social Health)</li>
                            </ul>
                        </motion.div>

                        {/* General disease description card */}
                        <motion.div
                            variants={slideUpVariants}
                            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <h3 className="mb-3 text-xl font-bold text-gray-800">
                                🦠 রোগ কী?
                            </h3>
                            <p className="leading-8 text-gray-700">
                                রোগ হলো এমন একটি অবস্থা যেখানে প্রাণীর স্বাভাবিক
                                স্বাস্থ্য ব্যাহত বা পরিবর্তিত হয়।
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {[
                                    'ব্যাকটেরিয়া',
                                    'ভাইরাস',
                                    'পরজীবী',
                                    'প্রোটোজোয়া',
                                    'ছত্রাক',
                                    'পুষ্টির ঘাটতি',
                                ].map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Bacterial section */}
                        <motion.div
                            variants={slideUpVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20,
                                },
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="rounded-xl bg-white p-5 shadow-sm"
                        >
                            <h4 className="font-bold text-blue-700">
                                🧫 ব্যাকটেরিয়াজনিত রোগ
                            </h4>

                            <p className="mt-3 leading-7 text-gray-700">
                                ব্যাকটেরিয়াজনিত রোগ হলো এমন রোগ যা বিভিন্ন
                                ধরনের ক্ষতিকর ব্যাকটেরিয়ার মাধ্যমে গবাদিপশুর
                                শরীরে সংক্রমণ সৃষ্টি করে। অপরিষ্কার খামার
                                পরিবেশ, দূষিত খাদ্য ও পানি, আক্রান্ত প্রাণীর
                                সংস্পর্শ এবং দুর্বল রোগপ্রতিরোধ ক্ষমতার কারণে
                                এসব রোগ দেখা যায়। সময়মতো চিকিৎসা না করলে দুধ
                                উৎপাদন কমে যেতে পারে, ওজন হ্রাস পেতে পারে এবং
                                প্রাণীর মৃত্যুও ঘটতে পারে।
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                                    Anthrax (অ্যানথ্রাক্স)
                                </span>

                                <span className="rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
                                    Black Quarter (ব্ল্যাক কোয়ার্টার)
                                </span>

                                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                                    Mastitis (মাস্টাইটিস)
                                </span>

                                <span className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
                                    Tetanus (টিটেনাস)
                                </span>
                            </div>

                            <div className="mt-4 rounded-lg border-l-4 border-blue-500 bg-blue-50 p-3">
                                <p className="text-sm text-blue-900">
                                    <strong>প্রতিরোধ:</strong> নিয়মিত টিকাদান,
                                    পরিষ্কার-পরিচ্ছন্ন খামার, বিশুদ্ধ খাদ্য ও
                                    পানি সরবরাহ এবং আক্রান্ত প্রাণীকে দ্রুত
                                    আলাদা রাখার মাধ্যমে ব্যাকটেরিয়াজনিত রোগ
                                    প্রতিরোধ করা সম্ভব।
                                </p>
                            </div>
                        </motion.div>

                        {/* Viral Section */}
                        <motion.div
                            variants={slideUpVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20,
                                },
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <h4 className="font-bold text-green-700">
                                🦠 ভাইরাসজনিত রোগ (Viral Diseases)
                            </h4>
                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                ভাইরাসজনিত রোগ হলো এমন সংক্রামক রোগ যা বিভিন্ন
                                ধরনের ভাইরাস দ্বারা সৃষ্টি হয়। এই রোগগুলো
                                সাধারণত আক্রান্ত প্রাণীর লালা, নাকের স্রাব,
                                রক্ত, দুধ, মল-মূত্র, শ্বাস-প্রশ্বাস অথবা দূষিত
                                খাদ্য ও পানির মাধ্যমে দ্রুত ছড়িয়ে পড়ে। অনেক
                                ভাইরাসজনিত রোগ অত্যন্ত সংক্রামক এবং স্বল্প
                                সময়ের মধ্যে পুরো খামারে ব্যাপক ক্ষতি করতে পারে।
                            </p>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                ভাইরাসজনিত রোগের কারণে জ্বর, মুখ ও পায়ে ক্ষত,
                                ক্ষুধামন্দা, দুর্বলতা, শ্বাসকষ্ট, স্নায়বিক
                                সমস্যা, উৎপাদন কমে যাওয়া এবং মৃত্যুও ঘটতে পারে।
                                রোগ প্রতিরোধের জন্য নিয়মিত টিকাদান,
                                বায়োসিকিউরিটি ব্যবস্থা এবং আক্রান্ত প্রাণীকে
                                দ্রুত আলাদা রাখা অত্যন্ত গুরুত্বপূর্ণ।
                            </p>

                            <div className="mt-4 rounded-lg bg-green-50 p-3">
                                <h5 className="mb-2 font-semibold text-green-800">
                                    সাধারণ ভাইরাসজনিত রোগ:
                                </h5>

                                <ul className="space-y-1 text-sm text-green-700">
                                    <li>✓ ফুট অ্যান্ড মাউথ ডিজিজ (FMD)</li>
                                    <li>✓ জলাতঙ্ক (Rabies)</li>
                                    <li>✓ রিন্ডারপেস্ট (Rinderpest)</li>
                                    <li>✓ বোভাইন ভাইরাল ডায়রিয়া (BVD)</li>
                                    <li>✓ লাম্পি স্কিন ডিজিজ (LSD)</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Toxicological section container */}
                        <motion.div
                            variants={slideUpVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20,
                                },
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <h3 className="mb-2 text-lg font-bold text-gray-800">
                                বিষক্রিয়াজনিত রোগ (Toxicological)
                            </h3>
                            <h4 className="flex items-center gap-2 text-sm font-bold text-red-700">
                                🧪 ক্ষতিকর ও বিষাক্ত উপাদানের প্রভাব
                            </h4>

                            <p className="mt-3 text-sm leading-7 text-gray-700">
                                বিষক্রিয়াজনিত রোগ সাধারণত প্রাণীর খাদ্য, পানি
                                বা পরিবেশের মাধ্যমে শরীরে প্রবেশ করা বিভিন্ন
                                রাসায়নিক পদার্থ, বিষাক্ত উদ্ভিদ, ছত্রাকজনিত
                                টক্সিন, কীটনাশক বা শিল্প বর্জ্যের কারণে হয়ে
                                থাকে। এসব বিষাক্ত উপাদান প্রাণীর পরিপাকতন্ত্র,
                                স্নায়ুতন্ত্র, শ্বাসতন্ত্র, লিভার ও কিডনির উপর
                                মারাত্মক ক্ষতিকর প্রভাব ফেলে এবং অনেক ক্ষেত্রে
                                আকস্মিক মৃত্যুর কারণও হতে পারে।
                            </p>

                            <div className="mt-4 space-y-2">
                                <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-gray-700">
                                    🧪{' '}
                                    <strong>
                                        নাইট্রেট বিষক্রিয়া (Nitrate Poisoning):
                                    </strong>
                                    অতিরিক্ত নাইট্রেটযুক্ত ঘাস বা খাদ্য গ্রহণের
                                    ফলে রক্তে অক্সিজেন পরিবহন ব্যাহত হয় এবং
                                    শ্বাসকষ্ট দেখা দেয়।
                                </div>

                                <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-gray-700">
                                    ☣️{' '}
                                    <strong>
                                        সায়ানাইড বিষক্রিয়া (Cyanide
                                        Poisoning):
                                    </strong>
                                    বিষাক্ত উদ্ভিদ বা দূষিত খাদ্য গ্রহণের ফলে
                                    দ্রুত শ্বাসকষ্ট, খিঁচুনি এবং মৃত্যু ঘটতে
                                    পারে।
                                </div>

                                <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-gray-700">
                                    🍄{' '}
                                    <strong>
                                        আফলাটক্সিন বিষক্রিয়া (Aflatoxin
                                        Poisoning):
                                    </strong>
                                    ছত্রাক দ্বারা দূষিত খাদ্য গ্রহণের ফলে
                                    লিভারের ক্ষতি এবং উৎপাদন ক্ষমতা হ্রাস পায়।
                                </div>

                                <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-gray-700">
                                    🐛{' '}
                                    <strong>
                                        কীটনাশক বিষক্রিয়া (Pesticide
                                        Poisoning):
                                    </strong>
                                    অতিরিক্ত বা ভুলভাবে ব্যবহৃত কীটনাশক প্রাণীর
                                    স্নায়ুতন্ত্রের মারাত্মক ক্ষতি করতে পারে।
                                </div>
                            </div>

                            <div className="mt-4 rounded-lg border-l-4 border-red-500 bg-red-50 p-3">
                                <p className="text-sm text-red-900">
                                    <strong>প্রতিরোধ:</strong> নিরাপদ খাদ্য ও
                                    পানি সরবরাহ, বিষাক্ত উদ্ভিদ ও রাসায়নিক থেকে
                                    প্রাণীকে দূরে রাখা, সঠিকভাবে কীটনাশক ব্যবহার
                                    এবং খাদ্য সংরক্ষণের সঠিক ব্যবস্থা গ্রহণ করা
                                    জরুরি।
                                </p>
                            </div>
                        </motion.div>

                        {/* Reproductive section container */}
                        <motion.div
                            variants={slideUpVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20,
                                },
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <h3 className="mb-2 text-lg font-bold text-gray-800">
                                প্রজনন রোগ (Reproductive Diseases)
                            </h3>
                            <h4 className="flex items-center gap-2 text-sm font-bold text-purple-700">
                                🧬 প্রজনন স্বাস্থ্য ও উৎপাদনশীলতা
                            </h4>

                            <p className="mt-3 text-sm leading-7 text-gray-700">
                                প্রজনন রোগ হলো গবাদিপশুর প্রজননতন্ত্রের বিভিন্ন
                                সংক্রমণ, হরমোনজনিত সমস্যা অথবা প্রজনন
                                ব্যবস্থাপনার ত্রুটির কারণে সৃষ্ট রোগসমূহ। এসব
                                রোগের ফলে বন্ধ্যাত্ব, গর্ভধারণে ব্যর্থতা,
                                গর্ভপাত, বাচ্চা জন্মদানে জটিলতা এবং দুধ ও মাংস
                                উৎপাদনে উল্লেখযোগ্য ক্ষতি হতে পারে।
                            </p>

                            <p className="mt-3 text-sm leading-7 text-gray-700">
                                অপরিচ্ছন্ন প্রসবকালীন পরিবেশ, কৃত্রিম প্রজননে
                                অসচেতনতা, ব্যাকটেরিয়াজনিত সংক্রমণ, পুষ্টির
                                ঘাটতি এবং হরমোনের ভারসাম্যহীনতা প্রজনন রোগের
                                প্রধান কারণ। খামারের লাভজনকতা বজায় রাখতে প্রজনন
                                স্বাস্থ্য ব্যবস্থাপনা অত্যন্ত গুরুত্বপূর্ণ।
                            </p>

                            <div className="mt-4 space-y-2">
                                <div className="rounded-lg bg-pink-50 px-3 py-2 text-sm text-gray-700">
                                    🐄{' '}
                                    <strong>
                                        এন্ডোমেট্রাইটিস (Endometritis):
                                    </strong>
                                    জরায়ুর অভ্যন্তরীণ আবরণে সংক্রমণ ও প্রদাহ।
                                </div>

                                <div className="rounded-lg bg-pink-50 px-3 py-2 text-sm text-gray-700">
                                    🩺 <strong>পাইওমেট্রা (Pyometra):</strong>
                                    জরায়ুর ভেতরে পুঁজ জমে যাওয়ার রোগ।
                                </div>

                                <div className="rounded-lg bg-pink-50 px-3 py-2 text-sm text-gray-700">
                                    🥚{' '}
                                    <strong>
                                        ওভেরিয়ান সিস্ট (Ovarian Cysts):
                                    </strong>
                                    ডিম্বাশয়ে তরলপূর্ণ সিস্ট তৈরি হয়ে প্রজননে
                                    সমস্যা সৃষ্টি করে।
                                </div>

                                <div className="rounded-lg bg-pink-50 px-3 py-2 text-sm text-gray-700">
                                    🚫{' '}
                                    <strong>অ্যানেস্ট্রাস (Anestrus):</strong>
                                    নির্ধারিত সময়ে হিটে না আসা বা প্রজনন চক্র
                                    বন্ধ থাকা।
                                </div>

                                <div className="rounded-lg bg-pink-50 px-3 py-2 text-sm text-gray-700">
                                    🔄{' '}
                                    <strong>
                                        রিপিট ব্রিডিং (Repeat Breeding):
                                    </strong>
                                    একাধিকবার প্রজনন করানোর পরও গর্ভধারণ না করা।
                                </div>

                                <div className="rounded-lg bg-pink-50 px-3 py-2 text-sm text-gray-700">
                                    🤰 <strong>গর্ভপাত (Abortion):</strong>
                                    গর্ভকাল সম্পূর্ণ হওয়ার পূর্বেই ভ্রূণ নষ্ট
                                    হয়ে যাওয়া।
                                </div>

                                <div className="rounded-lg bg-pink-50 px-3 py-2 text-sm text-gray-700">
                                    ⚠️{' '}
                                    <strong>
                                        রিটেইন্ড প্লাসেন্টা (Retained Placenta):
                                    </strong>
                                    প্রসবের পর নির্দিষ্ট সময়ের মধ্যে ফুল না
                                    পড়া।
                                </div>
                            </div>

                            <div className="mt-4 rounded-lg border-l-4 border-pink-500 bg-pink-50 p-3">
                                <p className="text-sm text-pink-900">
                                    <strong>প্রতিরোধ:</strong> সঠিক প্রজনন
                                    ব্যবস্থাপনা, পরিচ্ছন্ন প্রসবকালীন পরিবেশ,
                                    সুষম খাদ্য, নিয়মিত স্বাস্থ্য পরীক্ষা,
                                    কৃত্রিম প্রজননের সঠিক সময় নির্বাচন এবং
                                    পশুচিকিৎসকের পরামর্শ গ্রহণের মাধ্যমে অধিকাংশ
                                    প্রজনন রোগ প্রতিরোধ করা সম্ভব।
                                </p>
                            </div>
                        </motion.div>

                        {/* Surgical Section */}
                        <motion.div
                            variants={slideUpVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20,
                                },
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <h3 className="mb-2 text-lg font-bold text-gray-800">
                                শল্যচিকিৎসাজনিত রোগ (Surgical)
                            </h3>
                            <h4 className="flex items-center gap-2 text-sm font-bold text-teal-700">
                                🩺 শারীরিক আঘাত ও অস্ত্রোপচার
                            </h4>
                            <p className="mt-3 text-sm leading-7 text-gray-700">
                                শল্যচিকিৎসাজনিত রোগ বা সার্জিক্যাল রোগ হলো এমন
                                রোগ ও শারীরিক সমস্যাসমূহ যা সাধারণত বাহ্যিক
                                আঘাত, দুর্ঘটনা, জন্মগত ত্রুটি, অঙ্গের বিকৃতি,
                                টিউমার অথবা বিভিন্ন ধরনের শারীরিক জটিলতার কারণে
                                সৃষ্টি হয়। অধিকাংশ ক্ষেত্রে শুধুমাত্র ওষুধের
                                মাধ্যমে সম্পূর্ণ নিরাময় সম্ভব হয় না এবং
                                অস্ত্রোপচার (Surgery) বা বিশেষ চিকিৎসার প্রয়োজন
                                হয়।
                            </p>

                            <p className="mt-3 text-sm leading-7 text-gray-700">
                                সময়মতো রোগ নির্ণয় ও শল্যচিকিৎসা না করলে
                                প্রাণীর জীবনহানি, উৎপাদনশীলতা হ্রাস এবং
                                অর্থনৈতিক ক্ষতির ঝুঁকি বেড়ে যায়। তাই অভিজ্ঞ
                                পশুচিকিৎসকের তত্ত্বাবধানে দ্রুত চিকিৎসা গ্রহণ
                                করা অত্যন্ত গুরুত্বপূর্ণ।
                            </p>

                            <div className="mt-4 space-y-2">
                                <div className="rounded-lg bg-cyan-50 px-3 py-2 text-sm text-gray-700">
                                    🦴 <strong>হাড় ভাঙা (Fracture):</strong>
                                    দুর্ঘটনা বা আঘাতের কারণে হাড় ভেঙে যাওয়া।
                                </div>

                                <div className="rounded-lg bg-cyan-50 px-3 py-2 text-sm text-gray-700">
                                    🩹{' '}
                                    <strong>
                                        ক্ষত ও আঘাত (Wounds & Injuries):
                                    </strong>
                                    কাটা, ছিঁড়ে যাওয়া বা গভীর আঘাতজনিত সমস্যা।
                                </div>

                                <div className="rounded-lg bg-cyan-50 px-3 py-2 text-sm text-gray-700">
                                    🫃 <strong>হার্নিয়া (Hernia):</strong>
                                    শরীরের অভ্যন্তরীণ অঙ্গ স্বাভাবিক অবস্থান
                                    থেকে বাইরে চলে আসা।
                                </div>

                                <div className="rounded-lg bg-cyan-50 px-3 py-2 text-sm text-gray-700">
                                    🧬{' '}
                                    <strong>
                                        নাভির হার্নিয়া (Umbilical Hernia):
                                    </strong>
                                    বাছুরের নাভি অঞ্চলে সৃষ্ট সাধারণ জন্মগত
                                    সমস্যা।
                                </div>

                                <div className="rounded-lg bg-cyan-50 px-3 py-2 text-sm text-gray-700">
                                    🔴 <strong>টিউমার (Tumor):</strong>
                                    শরীরের বিভিন্ন স্থানে অস্বাভাবিক মাংসপিণ্ড
                                    বা বৃদ্ধিপ্রাপ্ত টিস্যু।
                                </div>

                                <div className="rounded-lg bg-cyan-50 px-3 py-2 text-sm text-gray-700">
                                    🐄 <strong>ব্লোট (Bloat):</strong>
                                    পাকস্থলীতে অতিরিক্ত গ্যাস জমে পেট ফুলে
                                    যাওয়া।
                                </div>

                                <div className="rounded-lg bg-cyan-50 px-3 py-2 text-sm text-gray-700">
                                    ⚠️{' '}
                                    <strong>
                                        জরায়ু বের হয়ে আসা (Uterine Prolapse):
                                    </strong>
                                    প্রসবের পর জরায়ু শরীরের বাইরে চলে আসা।
                                </div>

                                <div className="rounded-lg bg-cyan-50 px-3 py-2 text-sm text-gray-700">
                                    ⚕️{' '}
                                    <strong>
                                        যোনি বের হয়ে আসা (Vaginal Prolapse):
                                    </strong>
                                    যোনিপথ আংশিক বা সম্পূর্ণভাবে বাইরে চলে আসা।
                                </div>
                            </div>

                            <div className="mt-4 rounded-lg border-l-4 border-cyan-500 bg-cyan-50 p-3">
                                <p className="text-sm text-cyan-900">
                                    <strong>প্রতিরোধ:</strong> নিরাপদ খামার
                                    ব্যবস্থাপনা, দুর্ঘটনা প্রতিরোধ, সঠিক প্রসব
                                    ব্যবস্থাপনা, নিয়মিত স্বাস্থ্য পরীক্ষা এবং
                                    প্রাথমিক আঘাতের দ্রুত চিকিৎসার মাধ্যমে অনেক
                                    শল্যচিকিৎসাজনিত সমস্যা প্রতিরোধ করা সম্ভব।
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            variants={slideUpVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20,
                                },
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="rounded-xl bg-white p-5 shadow-sm"
                        >
                            <h4 className="font-bold text-purple-700">
                                🍄 ছত্রাকজনিত রোগ (Fungal Diseases)
                            </h4>

                            <p className="mt-3 text-sm leading-7 text-gray-700">
                                পরজীবীজনিত রোগ গবাদিপশুর দেহে বাহ্যিক (External)
                                অথবা অভ্যন্তরীণ (Internal) পরজীবীর আক্রমণের ফলে
                                সৃষ্টি হয়। এসব পরজীবী প্রাণীর রক্ত, পুষ্টি ও
                                শরীরের বিভিন্ন টিস্যু থেকে খাদ্য গ্রহণ করে, যার
                                ফলে দুর্বলতা, রক্তশূন্যতা, ওজন হ্রাস, উৎপাদন
                                ক্ষমতা কমে যাওয়া এবং রোগ প্রতিরোধ ক্ষমতা হ্রাস
                                পায়।
                            </p>

                            <div className="mt-4 space-y-2">
                                <div className="rounded-lg bg-yellow-50 px-3 py-2 text-sm text-gray-700">
                                    🕷️ <strong>বাহ্যিক পরজীবী:</strong> উকুন
                                    (Lice), টিক (Ticks), মাইটস (Mites)
                                </div>

                                <div className="rounded-lg bg-yellow-50 px-3 py-2 text-sm text-gray-700">
                                    🪱 <strong>অভ্যন্তরীণ পরজীবী:</strong>{' '}
                                    হুকওয়ার্ম (Hook Worm), টেপওয়ার্ম (Tape
                                    Worm), রাউন্ডওয়ার্ম (Round Worm)
                                </div>

                                <div className="rounded-lg bg-yellow-50 px-3 py-2 text-sm text-gray-700">
                                    🦠 <strong>প্রোটোজোয়াজনিত রোগ:</strong>{' '}
                                    ককসিডিওসিস (Coccidiosis), বেবেসিওসিস
                                    (Babesiosis), থাইলেরিওসিস (Theileriosis)
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            variants={slideUpVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 20,
                                },
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="rounded-xl bg-white p-5 shadow-sm"
                        >
                            <h4 className="font-bold text-orange-700">
                                🥛 বিপাকীয় রোগ (Metabolic Diseases)
                            </h4>

                            <p className="mt-3 text-sm leading-7 text-gray-700">
                                বিপাকীয় রোগ হলো এমন রোগ যা প্রাণীর শরীরে পুষ্টি
                                উপাদান, খনিজ পদার্থ এবং শক্তির ভারসাম্যহীনতার
                                কারণে সৃষ্টি হয়। সাধারণত উচ্চ উৎপাদনশীল
                                দুগ্ধবতী গাভী, গর্ভবতী প্রাণী এবং প্রসব-পরবর্তী
                                সময়ে থাকা প্রাণীদের মধ্যে এসব রোগ বেশি দেখা
                                যায়। সঠিক পুষ্টি ব্যবস্থাপনা না থাকলে
                                উৎপাদনশীলতা কমে যায় এবং প্রাণীর স্বাস্থ্যের ওপর
                                মারাত্মক প্রভাব পড়ে।
                            </p>

                            <div className="mt-4 space-y-2">
                                <div className="rounded-lg bg-orange-50 px-3 py-2 text-sm text-gray-700">
                                    🥛{' '}
                                    <strong>মিল্ক ফিভার (Milk Fever):</strong>
                                    রক্তে ক্যালসিয়ামের মাত্রা কমে যাওয়ার কারণে
                                    প্রসবের পর গাভীর দুর্বলতা, দাঁড়াতে না পারা
                                    এবং পক্ষাঘাত দেখা দিতে পারে।
                                </div>

                                <div className="rounded-lg bg-orange-50 px-3 py-2 text-sm text-gray-700">
                                    ⚡{' '}
                                    <strong>
                                        অ্যাসিটোনেমিয়া / কিটোসিস (Acetonemia /
                                        Ketosis):
                                    </strong>
                                    শক্তির ঘাটতির কারণে শরীরে কিটোন বডি বৃদ্ধি
                                    পায়, ফলে ক্ষুধামন্দা, দুধ উৎপাদন কমে যাওয়া
                                    এবং ওজন হ্রাস ঘটে।
                                </div>

                                <div className="rounded-lg bg-orange-50 px-3 py-2 text-sm text-gray-700">
                                    🐄{' '}
                                    <strong>
                                        ফ্যাটি লিভার সিনড্রোম (Fatty Liver
                                        Syndrome):
                                    </strong>
                                    অতিরিক্ত চর্বি লিভারে জমা হয়ে লিভারের
                                    কার্যক্ষমতা কমিয়ে দেয়।
                                </div>

                                <div className="rounded-lg bg-orange-50 px-3 py-2 text-sm text-gray-700">
                                    🧂{' '}
                                    <strong>
                                        হাইপোম্যাগনেসেমিয়া (Grass Tetany):
                                    </strong>
                                    শরীরে ম্যাগনেসিয়ামের ঘাটতির ফলে খিঁচুনি,
                                    অস্থিরতা ও পেশীর কাঁপুনি দেখা দেয়।
                                </div>
                            </div>

                            <div className="mt-4 rounded-lg border-l-4 border-orange-500 bg-orange-50 p-3">
                                <p className="text-sm text-orange-900">
                                    <strong>প্রতিরোধ:</strong> সুষম খাদ্য
                                    সরবরাহ, পর্যাপ্ত খনিজ ও ভিটামিন প্রদান,
                                    গর্ভকালীন ও প্রসব-পরবর্তী বিশেষ পরিচর্যা এবং
                                    নিয়মিত পশুচিকিৎসকের পরামর্শ গ্রহণের মাধ্যমে
                                    বিপাকীয় রোগ প্রতিরোধ করা সম্ভব।
                                </p>
                            </div>
                        </motion.div>

                        {/* Miscellaneous other items */}
                        <motion.div
                            variants={slideUpVariants}
                            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <h4 className="font-bold text-rose-700">
                                ⚠️ অন্যান্য রোগ
                            </h4>
                            <p className="mt-2 text-sm text-gray-600">
                                Tumor, Bloat, Uterine Prolapse
                            </p>
                        </motion.div>
                    </motion.div>
                </div>

                {/* 5. CUSTOM FAQ SECTION */}
                <motion.section
                    variants={staggerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="space-y-4"
                >
                    <div className="text-center">
                        <h2 className="text-xl font-extrabold tracking-tight text-gray-900">
                            সাধারণ প্রশ্ন ও উত্তর
                        </h2>
                        <p className="mt-0.5 text-sm text-gray-500">
                            খামার ব্যবস্থাপক ও পশুপালকদের জন্য গুরুত্বপূর্ণ তথ্য ও নির্দেশিকা।
                        </p>
                    </div>
                    <div className="space-y-3">
                        {faqs.map((faq, idx) => (
                            <motion.div
                                key={idx}
                                variants={slideUpVariants}
                                className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs"
                            >
                                <button
                                    onClick={() =>
                                        setOpenFaq(openFaq === idx ? null : idx)
                                    }
                                    className="relative flex w-full items-center justify-center p-4 text-center font-semibold text-gray-800 transition-colors hover:bg-gray-50"
                                >
                                    <span>{faq.q}</span>
                                    <motion.svg
                                        animate={{
                                            rotate: openFaq === idx ? 180 : 0,
                                        }}
                                        transition={{
                                            duration: 0.3,
                                            ease: 'easeOut',
                                        }}
                                        className="absolute right-4 h-4 w-4 text-gray-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </motion.svg>
                                </button>
                                <AnimatePresence initial={false}>
                                    {openFaq === idx && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: 'auto',
                                                opacity: 1,
                                            }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{
                                                duration: 0.35,
                                                ease: 'easeInOut',
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <div className="border-t border-gray-100 bg-gray-50/50 p-4 text-center text-sm leading-relaxed text-gray-600">
                                                {faq.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </div>

            {/* 6. FULL FOOTER COMPONENT */}
            <footer className="-mx-6 mt-16 -mb-6 border-t border-gray-200 bg-white px-6 py-8 text-center text-xs text-gray-500 md:text-sm">
                <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © 2026 Livestock Management System Dashboard. All Rights
                        Reserved.
                    </p>
                    <div className="flex justify-center gap-4 font-medium text-gray-400">
                        <a
                            href="/diseases"
                            className="transition-colors hover:text-gray-600"
                        >
                            Index Registry
                        </a>
                        <span>•</span>
                        <a
                            href="#"
                            className="transition-colors hover:text-gray-600"
                        >
                            Biosecurity Protocols
                        </a>
                        <span>•</span>
                        <a
                            href="#"
                            className="transition-colors hover:text-gray-600"
                        >
                            DLS Support Helpline
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
}

Show.layout = (page: React.ReactElement<PageProps>) => {
    const { disease } = page?.props || {};

    const diseaseIndexUrl = '/dashboard';
    const diseaseShowUrl = `/diseases/${disease?.slug || 'loading'}`;

    const breadcrumbs = [
        {
            title: 'Dashboard',
            href: diseaseIndexUrl,
        },
        {
            title: disease?.name || 'Loading...',
            href: diseaseShowUrl,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigational Breadcrumbs Section */}
            <nav className="flex items-center gap-2 px-6 pt-6 text-sm font-medium text-gray-500">
                {breadcrumbs.map((crumb, index) => (
                    <span key={index} className="flex items-center gap-2">
                        <Link
                            href={crumb.href}
                            className="transition-colors hover:text-gray-900 hover:underline"
                        >
                            {crumb.title}
                        </Link>

                        {index < breadcrumbs.length - 1 && (
                            <svg
                                className="h-4 w-4 shrink-0 text-gray-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        )}
                    </span>
                ))}
            </nav>

            <main className="p-6">{page}</main>
        </div>
    );
};
