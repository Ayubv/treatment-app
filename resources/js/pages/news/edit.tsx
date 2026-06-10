import { useForm } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';

type User = {
    id: number;
    name: string;
    email: string;
};

type NewsItem = {
    id: number;
    title: string;
    content: string;
    image?: string;
    created_at: string;
    published_at: string;
    user: User;
};

type Props = {
    news: NewsItem;
};

export default function NewsEdit({ news }: Props) {
    const [imagePreview, setImagePreview] = useState<string | null>(
        news.image ? `/storage/${news.image}` : null
    );
    const { data, setData, put, processing, errors, recentlySuccessful } =
        useForm({
            title: news.title,
            content: news.content,
            published_at: news.published_at?.split('.')[0] || '',
            image: null as File | null,
        });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/news/${news.id}`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
                {/* Header */}
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/news"
                        className="rounded-lg border border-gray-300 bg-white p-2 text-gray-700 transition hover:bg-gray-50"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Edit News
                        </h1>
                        <p className="mt-1 text-gray-600">
                            Update the news article details
                        </p>
                    </div>
                </div>

                {/* Form */}
                <div className="rounded-xl bg-white p-8 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title */}
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                                Title *
                            </label>
                            <input
                                id="title"
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData('title', e.target.value)
                                }
                                placeholder="Enter news title"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        {/* Content */}
                        <div>
                            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                                Content *
                            </label>
                            <textarea
                                id="content"
                                rows={8}
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                                placeholder="Write your news content here..."
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                            />
                            {errors.content && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.content}
                                </p>
                            )}
                        </div>

                        {/* Image */}
                        <div>
                            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
                                Featured Image
                            </label>
                            <div className="space-y-3">
                                <input
                                    id="image"
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1 file:text-sm file:font-medium file:text-blue-600 transition hover:file:bg-blue-100"
                                />
                                {imagePreview && (
                                    <div className="relative inline-block">
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="h-40 rounded-lg object-cover"
                                        />
                                    </div>
                                )}
                            </div>
                            {errors.image && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.image}
                                </p>
                            )}
                        </div>

                        {/* Published Date */}
                        <div>
                            <label htmlFor="published_at" className="block text-sm font-medium text-gray-700 mb-2">
                                Publish Date
                            </label>
                            <input
                                id="published_at"
                                type="datetime-local"
                                value={data.published_at}
                                onChange={(e) =>
                                    setData('published_at', e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                            />
                            {errors.published_at && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.published_at}
                                </p>
                            )}
                        </div>

                        {/* Meta Info */}
                        <div className="space-y-2 rounded-lg bg-gray-50 p-4">
                            <div className="text-sm text-gray-600">
                                <strong>Created by:</strong> {news.user.name} (
                                {news.user.email})
                            </div>
                            <div className="text-sm text-gray-600">
                                <strong>Created at:</strong>{' '}
                                {new Date(news.created_at).toLocaleDateString(
                                    'en-US',
                                    {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    }
                                )}
                            </div>
                        </div>

                        {/* Success Message */}
                        {recentlySuccessful && (
                            <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700 border border-green-200">
                                News updated successfully!
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3 pt-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Saving...' : 'Save Changes'}
                            </button>

                            <Link
                                href="/news"
                                className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
