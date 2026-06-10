import { usePage } from '@inertiajs/react';

export default function Index() {
    const { diseases } = usePage().props as any;

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            {/* Header */}
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-green-700">
                    🐄 Livestock Diseases
                </h1>
                <p className="text-gray-500">
                    Total Diseases: {diseases.data.length}
                </p>
            </div>

            {/* Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {diseases.data.map((item: any) => (
                    <div
                        key={item.id}
                        className="rounded-2xl bg-white p-5 shadow-md transition hover:shadow-xl hover:-translate-y-1"
                    >
                        {/* Title */}
                        <h2 className="text-lg font-bold text-gray-800">
                            {item.attributes.name}
                        </h2>

                        {/* Category */}
                        <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                            {item.attributes.category}
                        </span>

                        {/* Causes */}
                        <p className="mt-4 text-sm text-gray-600">
                            <span className="font-semibold">Causes:</span>{' '}
                            {item.attributes.causes}
                        </p>

                        {/* Advice */}
                        <p className="mt-2 text-sm text-blue-600">
                            <span className="font-semibold">Advice:</span>{' '}
                            {item.attributes.advice}
                        </p>

                        {/* Button */}
                        <button className="mt-4 w-full rounded-lg bg-green-600 py-2 text-white transition hover:bg-green-700">
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}