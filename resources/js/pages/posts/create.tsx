



import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';

import axios from 'axios';

export default function Create() {
    // 1. Swap Inertia's useForm for standard React useState hooks
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [processing, setProcessing] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});
        setSuccessMessage('');

        try {
            // 2. Submit directly to your api/v1 route
            await axios.post('/api/v1/posts', { 
                title, 
                content 
            });

            // Clear inputs on successful creation
            setTitle('');
            setContent('');
            setSuccessMessage('Post created successfully!');
        } catch (error: any) {
            // 3. Catch Laravel's 422 validation errors array structure
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data.errors);
            } else {
                console.error('An unexpected error occurred:', error);
            }
        } finally {
            setProcessing(false);
        }
    };

    return (
        <>
            <Head title="Create Post" />

            <div className="min-h-screen bg-gray-100 px-4 py-8">
                <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm">

                    {/* Header */}
                    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Create Post
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Create a new blog post via the v1 API.
                            </p>
                        </div>

                        <Link
                            href="/posts"
                            className="inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
                        >
                            Back
                        </Link>
                    </div>

                    {/* Success Notification Alert */}
                    {successMessage && (
                        <div className="mb-6 rounded-xl bg-green-50 p-4 text-sm text-green-800 border border-green-200">
                            {successMessage}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-6">

                        {/* Title */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Title
                            </label>

                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                                placeholder="Enter post title"
                            />

                            {errors.title && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.title[0]}
                                </p>
                            )}
                        </div>

                        {/* Content */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Content
                            </label>

                            <textarea
                                rows={6}
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
                                placeholder="Write your content..."
                            />

                            {errors.content && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.content[0]}
                                </p>
                            )}
                        </div>

                        {/* Button Actions */}
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:opacity-50"
                            >
                                {processing ? 'Creating...' : 'Create Post'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </>
    );
}