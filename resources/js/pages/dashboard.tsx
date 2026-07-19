import { Head } from '@inertiajs/react';
import {
    Users,
    ShieldCheck,
    KeyRound,
    HeartPulse,
    ArrowUpRight,
} from 'lucide-react';

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

import { dashboard } from '@/routes';

const stats = [
    {
        title: 'Total Users',
        value: '125',
        color: 'bg-blue-100 dark:bg-blue-900/30',
        iconColor: 'text-blue-600',
        icon: Users,
        increase: '+12%',
    },
    {
        title: 'Roles',
        value: '8',
        color: 'bg-emerald-100 dark:bg-emerald-900/30',
        iconColor: 'text-emerald-600',
        icon: ShieldCheck,
        increase: '+2',
    },
    {
        title: 'Permissions',
        value: '36',
        color: 'bg-violet-100 dark:bg-violet-900/30',
        iconColor: 'text-violet-600',
        icon: KeyRound,
        increase: '+5',
    },
    {
        title: 'Treatments',
        value: '247',
        color: 'bg-rose-100 dark:bg-rose-900/30',
        iconColor: 'text-rose-600',
        icon: HeartPulse,
        increase: '+18%',
    },
];

const userChartData = [
    { month: 'Jan', users: 18 },
    { month: 'Feb', users: 25 },
    { month: 'Mar', users: 32 },
    { month: 'Apr', users: 28 },
    { month: 'May', users: 45 },
    { month: 'Jun', users: 55 },
];

const pieData = [
    {
        name: 'Users',
        value: 125,
    },
    {
        name: 'Treatments',
        value: 247,
    },
    {
        name: 'Products',
        value: 78,
    },
    {
        name: 'News',
        value: 35,
    },
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

export default function Dashboard() {
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <>
            <Head title="Dashboard" />

            <div className="space-y-6 p-4 lg:p-6">
                {/* Welcome Banner */}

                <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-cyan-600 p-8 text-white shadow-xl">
                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                        <div>
                            <h1 className="text-3xl font-bold">
                                Welcome Back 👋
                            </h1>

                            <p className="mt-2 text-emerald-100">
                                Hospital Management System Dashboard
                            </p>

                            <p className="mt-4 text-sm text-emerald-50">
                                {today}
                            </p>
                        </div>

                        <div className="hidden lg:block">
                            <div className="rounded-2xl bg-white/15 p-6 backdrop-blur">
                                <p className="text-sm">System Status</p>

                                <h2 className="mt-2 text-4xl font-bold">
                                    Online
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Statistics */}

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="group rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            {item.title}
                                        </p>

                                        <h2 className="mt-2 text-4xl font-bold">
                                            {item.value}
                                        </h2>
                                    </div>

                                    <div
                                        className={`rounded-2xl p-4 ${item.color}`}
                                    >
                                        <Icon
                                            className={`h-8 w-8 ${item.iconColor}`}
                                        />
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center justify-between">
                                    <span className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                                        <ArrowUpRight className="h-4 w-4" />

                                        {item.increase}
                                    </span>

                                    <span className="text-xs text-slate-500">
                                        This Month
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Line Chart */}

                    <div className="rounded-2xl border bg-white p-6 shadow-sm lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold">
                                Monthly User Growth
                            </h2>

                            <p className="text-sm text-slate-500">
                                User registrations over the last six months
                            </p>
                        </div>

                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={userChartData}>
                                    <CartesianGrid strokeDasharray="3 3" />

                                    <XAxis dataKey="month" />

                                    <YAxis />

                                    <Tooltip />

                                    <Line
                                        type="monotone"
                                        dataKey="users"
                                        stroke="#10B981"
                                        strokeWidth={4}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Pie Chart */}

                    <div className="rounded-2xl border bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <h2 className="mb-6 text-xl font-bold">
                            System Overview
                        </h2>

                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        dataKey="value"
                                        outerRadius={90}
                                        innerRadius={50}
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell
                                                key={index}
                                                fill={
                                                    COLORS[
                                                        index % COLORS.length
                                                    ]
                                                }
                                            />
                                        ))}
                                    </Pie>

                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-4 space-y-2">
                            {pieData.map((item, index) => (
                                <div
                                    key={item.name}
                                    className="flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="h-3 w-3 rounded-full"
                                            style={{
                                                background: COLORS[index],
                                            }}
                                        />

                                        <span>{item.name}</span>
                                    </div>

                                    <span className="font-semibold">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
