import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';

import { Menu, HeartPulse, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { TypeAnimation } from 'react-type-animation';

import { store } from '@/actions/App/Http/Controllers/ContactController';

export default function Home() {
    // Interactive States
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(
        null,
    );
    const [showDocumentation, setShowDocumentation] = useState(false);

    const [mobileMenu, setMobileMenu] = useState(false);

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    const [subscribeEmail, setSubscribeEmail] = useState('');

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        message: '',
    });

    const { flash } = usePage<{
        flash: {
            success?: string;
            error?: string;
        };
    }>().props;

    const [showSuccess, setShowSuccess] = useState(!!flash.success);

    useEffect(() => {
        if (flash.success) {
            setShowSuccess(true);

            const timer = setTimeout(() => {
                setShowSuccess(false);
            }, 1000);

            return () => clearTimeout(timer);
        }
    }, [flash.success]);

    // Global Section Dynamic Variant Orchestration
    const sectionVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                ease: [0.215, 0.61, 0.355, 1.0],
                staggerChildren: 0.12,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: 'easeOut' },
        },
    };

    return (
        <>
            <Head title="Livestock Health Management System" />

            <div
                className="fixed-top min-h-screen overflow-x-hidden bg-slate-50 text-slate-800 selection:bg-emerald-200"
                id="home"
            >
                {/* NAVBAR */}
                <motion.header
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed top-0 left-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-lg"
                >
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-xl font-bold text-emerald-700"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1, 1.15, 1],
                                }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            >
                                <HeartPulse className="h-8 w-8 text-green-500" />
                            </motion.div>

                            <span>Livestock Care</span>
                        </Link>
                        {/* Desktop Menu */}
                        <nav className="hidden items-center gap-8 font-medium text-slate-700 lg:flex">
                            <button
                                onClick={() => scrollToSection('home')}
                                className="transition hover:text-emerald-600"
                            >
                                Home
                            </button>

                            <Link
                                href="/login"
                                className="transition hover:text-emerald-600"
                            >
                                Diseases
                            </Link>

                            <Link
                                href="/login"
                                className="transition hover:text-emerald-600"
                            >
                                Treatments
                            </Link>

                            <button
                                onClick={() => scrollToSection('contact')}
                                className="transition hover:text-emerald-600"
                            >
                                Contact
                            </button>
                        </nav>
                        {/* Mobile Button */}
                        <button
                            onClick={() => setMobileMenu(!mobileMenu)}
                            className="rounded-lg p-2 lg:hidden"
                        >
                            {mobileMenu ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>

                    {/* Mobile Menu */}

                    {mobileMenu && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="border-t bg-white shadow-lg lg:hidden"
                        >
                            <div className="space-y-2 p-6">
                                <button
                                    onClick={() => {
                                        scrollToSection('home');
                                        setMobileMenu(false);
                                    }}
                                    className="block w-full rounded-lg px-4 py-3 text-left hover:bg-emerald-50"
                                >
                                    Home
                                </button>

                                <Link
                                    href="/login"
                                    className="block rounded-lg px-4 py-3 hover:bg-emerald-50"
                                >
                                    Diseases
                                </Link>

                                <Link
                                    href="/login"
                                    className="block rounded-lg px-4 py-3 hover:bg-emerald-50"
                                >
                                    Treatments
                                </Link>

                                <button
                                    onClick={() => {
                                        scrollToSection('contact');
                                        setMobileMenu(false);
                                    }}
                                    className="block w-full rounded-lg px-4 py-3 text-left hover:bg-emerald-50"
                                >
                                    Contact
                                </button>
                            </div>
                        </motion.div>
                    )}
                </motion.header>

                {/* HERO SECTION */}
                <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-green-700 text-white">
                    {/* Background Effect */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,.15),transparent_55%)]"></div>

                    <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
                        {/* LEFT CONTENT */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h4 className="mt-6 text-xl leading-tight font-black text-yellow-300 md:text-2xl">
                                <TypeAnimation
                                    sequence={[
                                        'Livestock Health',
                                        2000,
                                        'Animal Healthcare',
                                        2000,
                                        'Veterinary Management',
                                        2000,
                                        'Smart Livestock Care',
                                        2000,
                                    ]}
                                    wrapper="span"
                                    speed={40}
                                    repeat={Infinity}
                                    className="block"
                                />
                            </h4>
                            <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-100">
                                Modern livestock healthcare platform that helps
                                farmers, veterinarians and researchers diagnose
                                diseases, manage treatments, monitor animal
                                health and improve farm productivity.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <button
                                    onClick={() => setShowDocumentation(true)}
                                    className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-700"
                                >
                                    📄 See Documentation
                                </button>
                            </div>

                            {/* Statistics */}
                            <div className="mt-12 grid grid-cols-3 gap-6">
                                <div>
                                    <h2 className="text-3xl font-bold text-yellow-300">
                                        500+
                                    </h2>
                                    <p className="text-sm text-emerald-100">
                                        Diseases
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-3xl font-bold text-yellow-300">
                                        1000+
                                    </h2>
                                    <p className="text-sm text-emerald-100">
                                        Treatments
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-3xl font-bold text-yellow-300">
                                        24/7
                                    </h2>
                                    <p className="text-sm text-emerald-100">
                                        Support
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* RIGHT IMAGE */}
                        <div className="relative flex items-center justify-center">
                            {/* Outer Rotating Ring */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 40,
                                    repeat: Infinity,
                                    ease: 'linear',
                                }}
                                className="absolute h-[390px] w-[390px] rounded-full border-2 border-dashed border-white/40"
                            />

                            {/* Inner Rotating Ring */}
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{
                                    duration: 25,
                                    repeat: Infinity,
                                    ease: 'linear',
                                }}
                                className="absolute h-[350px] w-[350px] rounded-full border border-emerald-300/40"
                            />

                            {/* Glow */}
                            <div className="absolute h-[320px] w-[320px] rounded-full bg-emerald-400/20 blur-3xl"></div>

                            {/* Floating Image */}
                            <motion.img
                                src="/images/gramN1.jpg"
                                alt="Livestock Management"
                                animate={{
                                    y: [0, -12, 0],
                                    scale: [1, 1.02, 1],
                                }}
                                transition={{
                                    duration: 10,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                                className="relative z-20 h-[320px] w-[320px] rounded-full object-cover shadow-2xl"
                            />

                            {/* Orbit Dot 1 */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 20,
                                    repeat: Infinity,
                                    ease: 'linear',
                                }}
                                className="absolute h-[390px] w-[390px]"
                            >
                                <div className="absolute top-0 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-yellow-400 shadow-lg"></div>
                            </motion.div>

                            {/* Orbit Dot 2 */}
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{
                                    duration: 28,
                                    repeat: Infinity,
                                    ease: 'linear',
                                }}
                                className="absolute h-[350px] w-[350px]"
                            >
                                <div className="absolute bottom-0 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-blue-400 shadow-lg"></div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* VETERINARY SPECIALISTS */}
                <section className="overflow-hidden bg-gradient-to-b from-white to-emerald-50 py-24">
                    <div className="mx-auto max-w-7xl px-6">
                        <motion.div
                            variants={sectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-100px' }}
                            className="mb-16 text-center"
                        >
                            <motion.span
                                variants={itemVariants}
                                className="rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-bold tracking-widest text-emerald-700 uppercase"
                            >
                                Expert Team
                            </motion.span>

                            <motion.h2
                                variants={itemVariants}
                                className="mt-4 text-4xl font-black tracking-tight text-slate-900"
                            >
                                Meet Our Veterinary Specialists
                            </motion.h2>

                            <motion.p
                                variants={itemVariants}
                                className="mx-auto mt-3 max-w-2xl text-slate-500"
                            >
                                Experienced livestock veterinarians dedicated to
                                livestock health, disease prevention and farm
                                productivity.
                            </motion.p>
                        </motion.div>

                        <motion.div
                            variants={sectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
                        >
                            {[
                                {
                                    name: 'Dr. Ahmed Hassan',
                                    role: 'Livestock Specialist',
                                    image: '/images/spe1.jpg',
                                },
                                {
                                    name: 'Dr. Sarah Khan',
                                    role: 'Disease Specialist',
                                    image: '/images/spe2.jpg',
                                },
                                {
                                    name: 'Dr. Rahman',
                                    role: 'Surgery Specialist',
                                    image: '/images/spe3.jpg',
                                },
                                {
                                    name: 'Dr. Karim',
                                    role: 'Nutrition Specialist',
                                    image: '/images/spe4.jpg',
                                },
                            ].map((doctor) => (
                                <motion.div
                                    key={doctor.name}
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -10,
                                        scale: 1.02,
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:shadow-2xl"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={doctor.image}
                                            alt={doctor.name}
                                            className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                                        />

                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                    </div>

                                    <div className="p-6 text-center">
                                        <h3 className="text-xl font-bold text-slate-800">
                                            {doctor.name}
                                        </h3>

                                        <p className="mt-2 text-sm font-semibold text-emerald-600">
                                            {doctor.role}
                                        </p>

                                        <div className="mt-4 flex justify-center gap-2">
                                            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                                                10+ Years
                                            </span>

                                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                                Veterinary
                                            </span>
                                        </div>

                                        <button className="mt-6 w-full rounded-xl bg-emerald-600 py-3 font-semibold text-white transition hover:bg-emerald-700">
                                            View Profile
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>
                {/* STATS SECTION */}
                <section className="mx-auto max-w-7xl px-6 py-6">
                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid gap-6 sm:grid-cols-2 md:grid-cols-4"
                    >
                        {[
                            ['500+', 'Diseases'],
                            ['5000+', 'Symptoms'],
                            ['15000+', 'Treatments'],
                            ['1000+', 'Doctors'],
                        ].map(([value, label]) => (
                            <motion.div
                                key={label}
                                variants={itemVariants}
                                whileHover={{ scale: 1.03 }}
                                className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm"
                            >
                                <h2 className="text-4xl font-extrabold text-emerald-600">
                                    {value}
                                </h2>
                                <p className="mt-2 font-medium text-slate-500">
                                    {label}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* FEATURED / FILTERED DISEASES */}
                <section className="mx-auto max-w-7xl px-6 py-20">
                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row"
                    >
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                            {selectedCategory || searchQuery
                                ? '⚡ Dynamic Filtration Results'
                                : 'Featured Medical Profiles'}
                        </h2>
                        <AnimatePresence>
                            {(selectedCategory || searchQuery) && (
                                <motion.button
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    onClick={() => {
                                        setSelectedCategory(null);
                                        setSearchQuery('');
                                    }}
                                    className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-500 transition-colors hover:bg-red-100"
                                >
                                    Clear Live View Filters ×
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    <motion.div
                        layout
                        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        <AnimatePresence mode="popLayout">
                            <motion.div
                                key=""
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -8 }}
                                transition={{ duration: 0.4 }}
                                className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:shadow-2xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src="images/fea1.png"
                                        alt="Foot and Mouth Disease"
                                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                </div>

                                <div className="p-6">
                                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"></span>

                                    <h4 className="mt-4 text-sm font-bold text-slate-800">
                                        Tuberculosis (গবাদি পশুর যক্ষ্মা)
                                    </h4>

                                    <p className="mt-3 text-sm leading-6 text-slate-500">
                                        Tuberculosis (গবাদি পশুর যক্ষ্মা) একটি
                                        ব্যাকটেরিয়াজনিত দীর্ঘস্থায়ী সংক্রামক
                                        রোগ, যা প্রধানত Mycobacterium bovis
                                        ব্যাকটেরিয়ার কারণে হয়। এটি গরু, মহিষসহ
                                        অন্যান্য প্রাণী এবং মানুষের মধ্যেও
                                        সংক্রমিত হতে পারে (Zoonotic disease)।
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <AnimatePresence mode="popLayout">
                            <motion.div
                                key=""
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -8 }}
                                transition={{ duration: 0.4 }}
                                className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:shadow-2xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src="images/fea2.png"
                                        alt="Tuberculosis"
                                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                </div>

                                <div className="p-6">
                                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"></span>

                                    <h4 className="mt-4 text-sm font-bold text-slate-800">
                                        Milk Fever (মিল্ক ফিভার / দুধ জ্বর)
                                    </h4>

                                    <p className="mt-3 text-sm leading-6 text-slate-500">
                                        Milk Fever (মিল্ক ফিভার / দুধ জ্বর) হলো
                                        গরুদের একটি সাধারণ রোগ যা সাধারণত জন্মের
                                        পর বা দুধ দেওয়ার সময় ঘটে। এটি
                                        ক্যালসিয়ামের অভাবের কারণে হয়, যা গরুর
                                        শরীরে গুরুত্বপূর্ণ। এই রোগটি দ্রুত
                                        চিকিৎসা না করলে গরুর জীবন হুমকির মধ্যে
                                        পড়তে পারে।
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                        <AnimatePresence mode="popLayout">
                            <motion.div
                                key=""
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -8 }}
                                transition={{ duration: 0.4 }}
                                className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:shadow-2xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src="images/fea3.png"
                                        alt="Foot and Mouth Disease"
                                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                </div>

                                <div className="p-6">
                                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"></span>

                                    <h4 className="mt-4 text-sm font-bold text-slate-800">
                                        Lumpy Skin Disease (LSD) (লাম্পি স্কিন
                                        ডিজিজ)
                                    </h4>

                                    <p className="mt-3 text-sm leading-6 text-slate-500">
                                        Lumpy Skin Disease (LSD) (লাম্পি স্কিন
                                        ডিজিজ) হলো গরুদের একটি সংক্রামক রোগ যা
                                        সাধারণত গরুর শরীরে লাম্পি বা গাঁটের মতো
                                        ফোলা সৃষ্টি করে। এটি সাধারণত ভাইরাসের
                                        কারণে হয় এবং এটি গরুর দেহে ত্বকের উপর
                                        লালচে বা বাদামী রঙের ফোলা সৃষ্টি করে। এই
                                        রোগটি দ্রুত চিকিৎসা না করলে গরুর জীবন
                                        হুমকির মধ্যে পড়তে পারে।
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <AnimatePresence mode="popLayout">
                            <motion.div
                                key=""
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -8 }}
                                transition={{ duration: 0.4 }}
                                className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:shadow-2xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src="images/fea2.png"
                                        alt="Tuberculosis"
                                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                </div>

                                <div className="p-6">
                                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"></span>

                                    <h4 className="mt-4 text-sm font-bold text-slate-800">
                                        Ketosis (কিটোসিস / Acetonemia)
                                    </h4>

                                    <p className="mt-3 text-sm leading-6 text-slate-500">
                                        Ketosis (কিটোসিস / Acetonemia) হলো
                                        গরুদের একটি সাধারণ রোগ যা সাধারণত দুধ
                                        দেওয়ার সময় ঘটে। এটি গরুর শরীরে কিটোন
                                        বডির অতিরিক্ত উৎপাদনের কারণে হয়, যা
                                        গরুর শরীরের শক্তি ব্যবহারের প্রক্রিয়ায়
                                        সমস্যা সৃষ্টি করে। এই রোগটি দ্রুত
                                        চিকিৎসা না করলে গরুর জীবন হুমকির মধ্যে
                                        পড়তে পারে।
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </section>

                {/* COMMON SYMTOMS BUTTONS */}
                <section className="border-y border-slate-200/60 bg-slate-100 py-20">
                    <div className="mx-auto max-w-7xl px-6">
                        <motion.div
                            variants={sectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="mb-12 text-center"
                        >
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                                Common Systemic Manifestations
                            </h2>
                            <p className="mt-2 text-sm text-slate-500">
                                Interact with any parameter below to isolate
                                disease metrics instantly.
                            </p>
                        </motion.div>

                        <motion.div
                            variants={sectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid gap-4 sm:grid-cols-2 md:grid-cols-4"
                        >
                            {[
                                { emoji: '🌡️', label: 'Fever' },
                                { emoji: '🥛', label: 'Low Milk' },
                                { emoji: '😴', label: 'Weakness' },
                                { emoji: '🤧', label: 'Nasal Discharge' },
                                { emoji: '💩', label: 'Diarrhea' },
                                { emoji: '😮‍💨', label: 'Breathing Difficulty' },
                                { emoji: '🍽', label: 'Appetite Loss' },
                                { emoji: '🩸', label: 'Swelling' },
                            ].map((item) => (
                                <motion.button
                                    key={item.label}
                                    variants={itemVariants}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => setSearchQuery(item.label)}
                                    className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-center text-sm font-bold shadow-sm transition-all ${searchQuery === item.label ? 'border-emerald-700 bg-emerald-700 text-white shadow-md' : 'border-slate-200/70 bg-white text-slate-700 hover:border-emerald-500'}`}
                                >
                                    <span>{item.emoji}</span>
                                    <span>{item.label}</span>
                                </motion.button>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* LIVESTOCK PROFILES SECTION */}
                <section className="mx-auto max-w-7xl px-6 py-24">
                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="mb-16 text-center"
                    >
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                            Active Husbandry Profiles Managed
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Select profiles to query historical vector trends.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid gap-8 md:grid-cols-3"
                    >
                        <motion.div
                            key=""
                            variants={itemVariants}
                            whileHover={{ y: -8 }}
                            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                        >
                            <div className="relative h-64 w-full overflow-hidden">
                                <img
                                    src="images/aniq.jpg"
                                    alt=""
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-slate-800">
                                    Profile
                                </h3>
                                <span className="mt-1 inline-block text-[10px] font-bold tracking-widest text-emerald-600 uppercase">
                                    Configure System Care Sheets
                                </span>
                            </div>
                        </motion.div>

                        <motion.div
                            key=""
                            variants={itemVariants}
                            whileHover={{ y: -8 }}
                            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                        >
                            <div className="relative h-64 w-full overflow-hidden">
                                <img
                                    src="images/ani3.jpg"
                                    alt=""
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-slate-800">
                                    Profile
                                </h3>
                                <span className="mt-1 inline-block text-[10px] font-bold tracking-widest text-emerald-600 uppercase">
                                    Configure System Care Sheets
                                </span>
                            </div>
                        </motion.div>

                        <motion.div
                            key=""
                            variants={itemVariants}
                            whileHover={{ y: -8 }}
                            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                        >
                            <div className="relative h-64 w-full overflow-hidden">
                                <img
                                    src="images/ani2.jpg"
                                    alt=""
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-slate-800">
                                    Profile
                                </h3>
                                <span className="mt-1 inline-block text-[10px] font-bold tracking-widest text-emerald-600 uppercase">
                                    Configure System Care Sheets
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                </section>

                {/* SUBSCRIBE FIELD */}
                <section className="relative overflow-hidden bg-gradient-to-r from-emerald-800 to-green-700 py-24 text-white">
                    <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
                        <motion.div
                            variants={sectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <motion.h2
                                variants={itemVariants}
                                className="mb-4 text-4xl font-bold tracking-tight"
                            >
                                Subscribe for Structural Alerts
                            </motion.h2>
                            <motion.p
                                variants={itemVariants}
                                className="mx-auto mb-8 max-w-xl text-emerald-100"
                            >
                                Receive programmatic notifications concerning
                                seasonal epidemiological breakouts.
                            </motion.p>

                            <motion.form
                                variants={itemVariants}
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    alert(`Registered ${subscribeEmail}`);
                                    setSubscribeEmail('');
                                }}
                                className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
                            >
                                <input
                                    type="email"
                                    required
                                    value={subscribeEmail}
                                    onChange={(e) =>
                                        setSubscribeEmail(e.target.value)
                                    }
                                    placeholder="Enter secure email address..."
                                    className="flex-1 rounded-xl px-5 py-3.5 font-medium text-slate-900 placeholder-slate-400 focus:ring-4 focus:ring-emerald-400/50 focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    className="rounded-xl bg-white px-6 py-3.5 font-bold text-emerald-800 shadow-md transition-all hover:bg-emerald-50 active:scale-95"
                                >
                                    Subscribe
                                </button>
                            </motion.form>
                        </motion.div>
                    </div>
                </section>

                {/* CONTACT INTAKE FORM */}
                <section className="mx-auto max-w-2xl px-6 py-24" id="contact">
                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <div className="mb-12 text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                                Contact Veterinary Field Desk
                            </h2>
                            <p className="mt-2 text-sm text-slate-500">
                                Transmit real-time clinical concerns to assigned
                                specialists.
                            </p>
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();

                                post(store().url, {
                                    preserveScroll: true,
                                    onSuccess: () => {
                                        reset();
                                    },
                                });
                            }}
                            className="space-y-5 rounded-3xl border border-slate-100 bg-white p-6 shadow-xl md:p-10"
                        >
                            <div>
                                {/* success message */}
                                <AnimatePresence>
                                    {showSuccess && flash.success && (
                                        <motion.div
                                            initial={{
                                                opacity: 0,
                                                y: -30,
                                                scale: 0.95,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                y: 0,
                                                scale: 1,
                                            }}
                                            exit={{
                                                opacity: 0,
                                                y: -30,
                                                scale: 0.95,
                                            }}
                                            transition={{ duration: 0.4 }}
                                            className="fixed top-6 left-1/2 z-50 w-[90%] max-w-md -translate-x-1/2 rounded-xl border border-green-200 bg-green-100 px-6 py-4 shadow-2xl"
                                        >
                                            <div className="flex items-center gap-3">
                                                <svg
                                                    className="h-6 w-6 text-green-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M5 13l4 4L19 7"
                                                    />
                                                </svg>

                                                <p className="font-medium text-green-700">
                                                    {flash.success}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-400 uppercase">
                                    Full Name
                                </label>

                                <input
                                    required
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    className="w-full rounded-xl border border-slate-200 p-3.5 text-sm"
                                    placeholder="John Doe"
                                />

                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-400 uppercase">
                                    Secure Email
                                </label>

                                <input
                                    required
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    className="w-full rounded-xl border border-slate-200 p-3.5 text-sm"
                                    placeholder="john@example.com"
                                />

                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-400 uppercase">
                                    Message
                                </label>

                                <textarea
                                    required
                                    rows={4}
                                    value={data.message}
                                    onChange={(e) =>
                                        setData('message', e.target.value)
                                    }
                                    className="w-full rounded-xl border border-slate-200 p-3.5 text-sm"
                                    placeholder="Write your message..."
                                />

                                {errors.message && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.message}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-xl bg-emerald-600 px-6 py-4 font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                            >
                                {processing
                                    ? 'Sending...'
                                    : 'Send Secure Message'}
                            </button>
                        </form>
                    </motion.div>
                </section>

                {/* FOOTER */}
                <footer className="border-t border-slate-800 bg-slate-900 py-16 text-slate-400">
                    <div className="mx-auto max-w-7xl px-6 text-center">
                        <h3 className="text-xl font-bold tracking-tight text-white">
                            Livestock Health Management System
                        </h3>
                        <p className="mx-auto mt-3 max-w-md text-sm text-slate-400/80">
                            Protecting multi-herd assets through programmatic
                            data engineering and veterinary medicine
                            integrations.
                        </p>
                        <div className="mx-auto my-8 h-[1px] max-w-xs bg-slate-800" />
                        <p className="text-xs text-slate-600">
                            © 2026 All Rights Reserved. Private Infrastructure
                            Portal Layer.
                        </p>
                    </div>
                </footer>

                {/* DOCUMENTATION MODAL */}

                <AnimatePresence>
                    {showDocumentation && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowDocumentation(false)}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0, y: 40 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0, y: 40 }}
                                transition={{ duration: 0.35 }}
                                onClick={(e) => e.stopPropagation()}
                                className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_80px_rgba(0,0,0,.35)]"
                            >
                                {/* HEADER */}
                                <div className="bg-gradient-to-r from-emerald-700 via-green-600 to-emerald-500 px-8 py-5 text-white">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h2 className="text-3xl font-bold">
                                                📄 System Documentation
                                            </h2>

                                            <p className="mt-1 text-sm text-emerald-100">
                                                Livestock Health Management
                                                System User Guide
                                            </p>
                                        </div>

                                        <button
                                            onClick={() =>
                                                setShowDocumentation(false)
                                            }
                                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition hover:rotate-90 hover:bg-red-500"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </div>

                                {/* BODY */}
                                <div className="flex-1 space-y-6 overflow-y-auto bg-slate-50 p-8">
                                    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
                                        <h3 className="mb-3 text-xl font-bold text-emerald-700">
                                            🐄 About System
                                        </h3>

                                        <p className="leading-8 text-gray-600">
                                            The Livestock Health Management
                                            System helps veterinarians, farmers
                                            and researchers diagnose diseases,
                                            manage symptoms, recommend
                                            treatments, monitor livestock health
                                            and improve farm productivity.
                                        </p>
                                    </div>

                                    <div className="grid gap-6 md:grid-cols-2">
                                        <div className="rounded-2xl bg-emerald-50 p-6 shadow-sm">
                                            <h3 className="mb-4 text-lg font-bold text-emerald-700">
                                                🚀 Features
                                            </h3>

                                            <ul className="space-y-3 text-gray-700">
                                                <li>✅ Disease Diagnosis</li>
                                                <li>✅ Symptom Management</li>
                                                <li>
                                                    ✅ Treatment Recommendation
                                                </li>
                                                <li>✅ Medicine & Dosage</li>
                                                <li>
                                                    ✅ Veterinary Consultation
                                                </li>
                                                <li>✅ Livestock Monitoring</li>
                                            </ul>
                                        </div>

                                        <div className="rounded-2xl bg-blue-50 p-6 shadow-sm">
                                            <h3 className="mb-4 text-lg font-bold text-blue-700">
                                                📖 User Guide
                                            </h3>

                                            <ol className="space-y-3 text-gray-700">
                                                <li>
                                                    1. Login to your account.
                                                </li>
                                                <li>
                                                    2. Select livestock disease.
                                                </li>
                                                <li>3. Review symptoms.</li>
                                                <li>4. View treatments.</li>
                                                <li>5. Follow dosage.</li>
                                                <li>6. Contact admin.</li>
                                            </ol>
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-6">
                                        <h3 className="mb-3 text-lg font-bold text-yellow-700">
                                            ⚠ Important Notice
                                        </h3>

                                        <p className="leading-8 text-gray-700">
                                            This system provides veterinary
                                            guidance only. Always consult a
                                            licensed veterinarian before
                                            administering medicines or
                                            treatments.
                                        </p>
                                    </div>
                                </div>

                                {/* FOOTER */}
                                <div className="border-t bg-white px-8 py-5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-500">
                                            Version 1.0 • Livestock Health
                                            Management System
                                        </span>

                                        <button
                                            onClick={() =>
                                                setShowDocumentation(false)
                                            }
                                            className="rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
                                        >
                                            Close Documentation
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}
