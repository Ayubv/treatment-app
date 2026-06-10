import { Link } from '@inertiajs/react';

// JSON:API compliant User type
type User = {
    id: string;
    type: string;
    attributes?: {
        name: string;
        email: string;
    };
};

// JSON:API compliant Post type matching your V2 structure
type Post = {
    id: string;
    type: string;
    attributes: {
        title: string;
        content: string;
        status: string;
        created_at: string;
        updated_at: string;
    };
    relationships?: {
        user: {
            data: {
                id: string;
                type: string;
            } | null;
        };
    };
    // Include user data directly if your controller side-loads/includes it inside the post resource
    user?: {
        name: string;
        email: string;
    };
};

type Props = {
    posts: {
        data: Post[];
        // Includes links/meta arrays if you kept the ->paginate(15) from V2
        links?: Array<{ url: string | null; label: string; active: boolean }>;
        meta?: { current_page: number; from: number; last_page: number; path: string; per_page: number; to: number; total: number };
    };
};

export default function Index({ posts }: Props) {
    return (
        <div className="min-h-screen bg-gray-100 px-4 py-6 sm:px-6">
            <div className="mx-auto max-w-5xl">
                {/* Header */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Posts
                    </h1>

                    <Link
                        href="/posts/create"
                        className="inline-flex items-center justify-center rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                    >
                        Create Post
                    </Link>
                </div>

                {/* Posts */}
                <div className="grid gap-6">
                    {posts.data.map((post) => (
                        <div
                            key={post.id}
                            className="rounded-2xl bg-white p-5 shadow-sm"
                        >
                            {/* Top */}
                            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                <h2 className="text-2xl font-semibold text-gray-900">
                                    {post.attributes.title}
                                </h2>

                                <span className="text-sm text-gray-500">
                                    {new Date(
                                        post.attributes.created_at
                                    ).toLocaleDateString()}
                                </span>
                            </div>

                            {/* Content */}
                            <p className="mb-5 leading-relaxed text-gray-700">
                                {post.attributes.content}
                            </p>

                            {/* Footer */}
                            <div className="flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                                {/* User Info (Optional Chaining handles cases where user include wasn't requested) */}
                                <div>
                                    <p className="text-sm font-medium text-gray-800">
                                        {post.user?.name ?? 'Anonymous Author'}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {post.user?.email ?? 'No email available'}
                                    </p>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-wrap gap-2">
                                    <button className="rounded-lg border px-3 py-2 text-sm transition hover:bg-gray-100">
                                        View
                                    </button>

                                    <button className="rounded-lg border px-3 py-2 text-sm transition hover:bg-gray-100">
                                        Edit
                                    </button>

                                    <button className="rounded-lg border border-red-300 px-3 py-2 text-sm text-red-600 transition hover:bg-red-50">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}