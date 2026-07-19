import { usePage,Link } from '@inertiajs/react';

interface NewsItem {
    id: string;
    attributes: {
        title: string;
        content: string;
        image: string | null;
        published_at: string;
    };
}

export default function Index() {
    const { news } = usePage().props as any;

    return (
        <div className="mx-auto max-w-7xl p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">
                    Latest News
                </h1>

                <p className="text-gray-500">
                    Total: {news.meta.total}
                </p>
                <Link href="http://127.0.0.1:8000/api/v1/books" className="btn btn-primary">
                   http://localhost:8000/api/v1/books
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {news.data.map((item: NewsItem) => (
                    <div
                        key={item.id}
                        className="overflow-hidden rounded-xl border bg-white shadow-sm hover:shadow-lg"
                    >
                        {item.attributes.image ? (
                            <img
                                src={item.attributes.image}
                                alt={item.attributes.title}
                                className="h-48 w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-48 items-center justify-center bg-gray-100 text-5xl">
                                📰
                            </div>
                        )}

                        <div className="p-5">
                            <h2 className="mb-3 text-lg font-semibold">
                                {item.attributes.title}
                            </h2>

                            <p className="mb-4 line-clamp-3 text-sm text-gray-600">
                                {item.attributes.content}
                            </p>

                            <div className="text-xs text-gray-500">
                                {new Date(
                                    item.attributes.published_at
                                ).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center gap-2">
                {news.meta.links?.map((link: any, index: number) => (
                    <button
                        key={index}
                        disabled={!link.url}
                        className={`rounded border px-3 py-2 ${
                            link.active
                                ? 'bg-blue-600 text-white'
                                : 'bg-white'
                        }`}
                    >
                        <span
                            dangerouslySetInnerHTML={{
                                __html: link.label,
                            }}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}