import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useState } from 'react';

export default function Home() {
    // Interactive States
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(
        null,
    );
    const [subscribeEmail, setSubscribeEmail] = useState('');
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        message: '',
    });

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

    // Static Data Matrices
    const diseaseCategories = [
        { id: 'viral', name: '🦠 Viral Diseases' },
        { id: 'bacterial', name: '🧫 Bacterial Diseases' },
        { id: 'parasitic', name: '🪱 Parasitic Diseases' },
        { id: 'metabolic', name: '⚡ Metabolic Diseases' },
        { id: 'reproductive', name: '🧬 Reproductive Diseases' },
        { id: 'toxicological', name: '☠️ Toxicological Diseases' },
    ];

    const featuredDiseases = [
        {
            name: 'Foot and Mouth Disease',
            category: 'viral',
            symptoms: ['Fever', 'Weakness', 'Appetite Loss'],
            img: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30',
        },
        {
            name: 'Anthrax',
            category: 'bacterial',
            symptoms: ['Fever', 'Weakness', 'High Mortality'],
            img: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30',
        },
        {
            name: 'Mastitis',
            category: 'bacterial',
            symptoms: ['Swelling', 'Low Milk', 'Fever'],
            img: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30',
        },
    ];

    const filteredDiseases = featuredDiseases.filter((disease) => {
        const matchesCategory = selectedCategory
            ? disease.category === selectedCategory
            : true;
        const matchesSearch =
            disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            disease.symptoms.some((s) =>
                s.toLowerCase().includes(searchQuery.toLowerCase()),
            );

        return matchesCategory && matchesSearch;
    });

    return (
        <>
            <Head title="Livestock Health Management System" />

            <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-800 selection:bg-emerald-200">
                {/* NAVBAR */}
                <motion.header
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-md"
                >
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-xl font-bold text-emerald-700"
                        >
                            🐄 Livestock Care
                        </Link>
                        <nav className="hidden gap-6 font-medium text-slate-600 md:flex">
                            {['Home', 'Diseases', 'Treatments', 'Contact'].map(
                                (item) => (
                                    <Link
                                        key={item}
                                        href={
                                            item === 'Home'
                                                ? '/'
                                                : `/${item.toLowerCase()}`
                                        }
                                        className="relative transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-600 after:transition-all hover:text-emerald-600 hover:after:w-full"
                                    >
                                        {item}
                                    </Link>
                                ),
                            )}
                        </nav>
                    </div>
                </motion.header>

                {/* HERO SECTION */}
                <section className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-green-600 text-white">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-40" />
                    <div className="relative z-10 mx-auto max-w-7xl px-6 py-28">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.8,
                                ease: [0.25, 1, 0.5, 1],
                            }}
                            className="max-w-3xl"
                        >
                            <h1 className="mb-6 text-5xl font-black tracking-tight md:text-6xl">
                                Livestock Health Management System
                            </h1>
                            <p className="mb-8 max-w-2xl text-lg text-emerald-100/90">
                                Monitor diseases instantly, accurately parse
                                structural symptoms, and sustainably improve
                                production yield.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/diseases"
                                    className="rounded-xl bg-white px-6 py-3 font-semibold text-emerald-700 shadow-md transition-all hover:bg-emerald-50 hover:shadow-lg active:scale-95"
                                >
                                    Browse Diseases
                                </Link>
                                <Link
                                    href="/treatments"
                                    className="rounded-xl border-2 border-white/80 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10 active:scale-95"
                                >
                                    Treatments
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* SEARCH & CONTROL COMPONENT */}
                <section className="relative z-20 mx-auto -mt-10 max-w-7xl px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="rounded-3xl border border-slate-100 bg-white p-5 shadow-xl md:p-6"
                    >
                        <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
                            <div className="w-full lg:w-1/3">
                                <input
                                    type="text"
                                    placeholder="🔍 Search symptoms or diseases..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none"
                                />
                            </div>
                            <div className="flex w-full flex-wrap justify-start gap-2 lg:w-2/3 lg:justify-end">
                                <button
                                    onClick={() => setSelectedCategory(null)}
                                    className={`rounded-xl px-4 py-2.5 text-xs font-bold tracking-wide transition-all ${!selectedCategory ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                >
                                    All Categories
                                </button>
                                {diseaseCategories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() =>
                                            setSelectedCategory(cat.id)
                                        }
                                        className={`rounded-xl px-4 py-2.5 text-xs font-bold tracking-wide transition-all ${selectedCategory === cat.id ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* VETERINARY SPECIALISTS */}
                <section className="overflow-hidden py-24">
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
                                animal health and farm productivity.
                            </motion.p>
                        </motion.div>

                        <motion.div
                            variants={sectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                            className="grid gap-8 md:grid-cols-2 xl:grid-cols-4"
                        >
                            {[
                                {
                                    name: 'Dr. Ahmed Hassan',
                                    role: 'Livestock Specialist',
                                    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2',
                                },
                                {
                                    name: 'Dr. Sarah Khan',
                                    role: 'Disease Expert',
                                    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f',
                                },
                                {
                                    name: 'Dr. Rahman',
                                    role: 'Surgery Specialist',
                                    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d',
                                },
                                {
                                    name: 'Dr. Karim',
                                    role: 'Nutrition Specialist',
                                    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d',
                                },
                            ].map((doctor) => (
                                <motion.div
                                    key={doctor.name}
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -10,
                                        transition: {
                                            duration: 0.3,
                                            ease: 'easeOut',
                                        },
                                    }}
                                    className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-md"
                                >
                                    <div className="relative h-72 overflow-hidden">
                                        <img
                                            src={doctor.image}
                                            alt={doctor.name}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="relative z-10 bg-white p-6 text-center">
                                        <h3 className="text-xl font-bold text-slate-800">
                                            {doctor.name}
                                        </h3>
                                        <p className="mt-1 text-sm font-semibold text-emerald-600">
                                            {doctor.role}
                                        </p>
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
                            ['100+', 'Treatments'],
                            ['1000+', 'Farmers'],
                            ['24/7', 'Support'],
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

                    <motion.div layout className="grid gap-8 md:grid-cols-3">
                        <AnimatePresence mode="popLayout">
                            {filteredDiseases.map((item) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.92, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.92, y: 10 }}
                                    transition={{
                                        duration: 0.4,
                                        ease: 'easeInOut',
                                    }}
                                    key={item.name}
                                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                                >
                                    <div>
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={item.img}
                                                alt={item.name}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                                            />
                                        </div>
                                        <div className="p-6">
                                            <span className="mb-3 inline-block rounded-md bg-emerald-50 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-700 uppercase">
                                                {item.category} Vector
                                            </span>
                                            <h3 className="text-xl font-bold tracking-tight text-slate-800">
                                                {item.name}
                                            </h3>
                                            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                                                {item.symptoms.map(
                                                    (symptom) => (
                                                        <li
                                                            key={symptom}
                                                            className="flex items-center gap-2"
                                                        >
                                                            <span className="rounded bg-emerald-50 px-1 text-xs font-bold text-emerald-500">
                                                                ✓
                                                            </span>{' '}
                                                            {symptom}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="p-6 pt-0">
                                        <Link
                                            href="/diseases"
                                            className="block rounded-xl border bg-slate-50 py-3 text-center text-xs font-bold text-slate-700 transition-colors hover:border-emerald-600 hover:bg-emerald-600 hover:text-white"
                                        >
                                            View Diagnostic Protocols
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    <AnimatePresence>
                        {filteredDiseases.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center"
                            >
                                <p className="font-medium text-slate-400">
                                    No diagnostic files found matching current
                                    parameter constraints.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </section>

                {/* COMMON SYMPTOMS BUTTONS */}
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
                        {[
                            {
                                name: 'Cow',
                                img: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a',
                            },
                            {
                                name: 'Goat',
                                img: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d',
                            },
                            {
                                name: 'Sheep',
                                img: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73',
                            },
                        ].map((animal) => (
                            <motion.div
                                key={animal.name}
                                variants={itemVariants}
                                whileHover={{ y: -8 }}
                                onClick={() => setSearchQuery(animal.name)}
                                className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                            >
                                <div className="relative h-64 w-full overflow-hidden">
                                    <img
                                        src={animal.img}
                                        alt={animal.name}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-bold text-slate-800">
                                        {animal.name} Profile
                                    </h3>
                                    <span className="mt-1 inline-block text-[10px] font-bold tracking-widest text-emerald-600 uppercase">
                                        Configure System Care Sheets
                                    </span>
                                </div>
                            </motion.div>
                        ))}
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
                <section className="mx-auto max-w-2xl px-6 py-24">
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
                                alert('Message sent!');
                                setContactForm({
                                    name: '',
                                    email: '',
                                    message: '',
                                });
                            }}
                            className="space-y-5 rounded-3xl border border-slate-100 bg-white p-6 shadow-xl md:p-10"
                        >
                            <div>
                                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-400 uppercase">
                                    Full Name
                                </label>
                                <input
                                    required
                                    type="text"
                                    value={contactForm.name}
                                    onChange={(e) =>
                                        setContactForm({
                                            ...contactForm,
                                            name: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-200 p-3.5 text-sm transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-400 uppercase">
                                    Secure Email
                                </label>
                                <input
                                    required
                                    type="email"
                                    value={contactForm.email}
                                    onChange={(e) =>
                                        setContactForm({
                                            ...contactForm,
                                            email: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-200 p-3.5 text-sm transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none"
                                    placeholder="john@farm-cloud.com"
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-xs font-bold tracking-wider text-slate-400 uppercase">
                                    Symptomatic Description / Message
                                </label>
                                <textarea
                                    required
                                    rows={4}
                                    value={contactForm.message}
                                    onChange={(e) =>
                                        setContactForm({
                                            ...contactForm,
                                            message: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-200 p-3.5 text-sm transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none"
                                    placeholder="Detail anomalous observations..."
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-emerald-600 px-6 py-4 font-bold text-white shadow-md transition-all hover:bg-emerald-700 active:scale-[0.99]"
                            >
                                Send Secure Message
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
            </div>
        </>
    );
}
