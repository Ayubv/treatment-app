import { Head, useForm } from '@inertiajs/react';
import axios from 'axios';
import { X, Globe, Image, Smile, Video } from 'lucide-react';
import type { FormEvent } from 'react';
//import { store } from '@/actions/App/Http/Controllers/PostController';

//import type { User } from '@/types/index';

interface Props {
    auth: any;
    onClose: () => void;
    onCreated: (post: any) => void;
}

export default function Create({ auth, onClose, onCreated }: Props) {
    const { data, setData, processing } = useForm({
        content: '',
        visibility: 'public',
        type: 'text',
        images: [] as File[],
        video: null as File | null,
    });

    const submit = async (e: FormEvent) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append('content', data.content);

        formData.append('type', data.type);
        formData.append('visibility', data.visibility);

        data.images.forEach((image) => {
            formData.append('images[]', image);
        });

        if (data.video) {
            formData.append('video', data.video);
        }

        try {
            const response = await axios.post('/posts', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            onCreated(response.data.post);

            onClose();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <Head title="Create post" />

            <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 p-4 backdrop-blur-sm">
                <div className="flex h-[80vh] w-full max-w-[520px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                    {/* Header */}
                    <div className="relative flex items-center justify-center border-b border-slate-200 p-4">
                        <h2 className="text-xl font-bold text-slate-800">
                            Create post
                        </h2>
                        <button
                            type="button"
                            onClick={onClose}
                            className="absolute top-6 right-6 rounded-full bg-slate-100 p-2 transition hover:bg-slate-200"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <form onSubmit={submit} className="flex h-full flex-col">
                        {/* User Info */}
                        <div className="flex items-center gap-3 px-5 py-4">
                            {/* Avatar */}
                            <div className="relative shrink-0">
                                <img
                                    src={
                                        auth.user.avatar
                                            ? `/storage/${auth.user.avatar}`
                                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                                  auth.user.name,
                                              )}&background=1877F2&color=ffffff`
                                    }
                                    alt={auth.user.name}
                                    className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-md ring-1 ring-slate-200 transition duration-200 hover:scale-105"
                                />

                                {/* Online indicator */}
                                <span className="absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500"></span>
                            </div>

                            {/* Name + Audience */}
                            <div className="flex flex-col">
                                <h3 className="text-[15px] font-semibold text-slate-800">
                                    {auth.user.name}
                                </h3>

                                <button
                                    type="button"
                                    className="mt-1 flex w-fit items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                                >
                                    <Globe className="h-3.5 w-3.5" />
                                    Public
                                    <svg
                                        className="h-3 w-3"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Textarea moved to top */}
                        <div className="px-4 py-2">
                            <textarea
                                rows={4}
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                                placeholder="What's on your mind?"
                                className="min-h-[120px] w-full resize-none border-none text-xl outline-none placeholder:text-slate-500 focus:ring-0"
                            />
                        </div>

                        {/* Media Preview */}
                        {(data.images.length > 0 || data.video) && (
                            <div className="mx-4 mb-4 max-h-72 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-2">
                                {/* Images */}
                                {data.images.length > 0 && (
                                    <div
                                        className={`grid gap-2 ${
                                            data.images.length === 1
                                                ? 'grid-cols-1'
                                                : data.images.length === 2
                                                  ? 'grid-cols-2'
                                                  : 'grid-cols-2'
                                        }`}
                                    >
                                        {data.images.map((file, index) => (
                                            <div
                                                key={index}
                                                className="group relative overflow-hidden rounded-xl"
                                            >
                                                <img
                                                    src={URL.createObjectURL(
                                                        file,
                                                    )}
                                                    className={`w-full object-cover transition duration-300 group-hover:scale-105 ${
                                                        data.images.length === 1
                                                            ? 'h-64'
                                                            : 'h-40'
                                                    }`}
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setData(
                                                            'images',
                                                            data.images.filter(
                                                                (_, i) =>
                                                                    i !== index,
                                                            ),
                                                        )
                                                    }
                                                    className="absolute top-2 right-2 rounded-full bg-black/60 p-1.5 text-white transition hover:bg-red-600"
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Video */}
                                {data.video && (
                                    <div className="relative mt-2 overflow-hidden rounded-xl">
                                        <video
                                            src={URL.createObjectURL(
                                                data.video,
                                            )}
                                            controls
                                            className="max-h-72 w-full rounded-xl bg-black object-contain"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setData('video', null)
                                            }
                                            className="absolute top-2 right-2 rounded-full bg-black/60 p-1.5 text-white transition hover:bg-red-600"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                        {/* Add to post */}
                        <div className="px-4 pb-4">
                            <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3 transition hover:bg-slate-50">
                                <span className="text-sm font-semibold text-slate-700">
                                    Add to your post
                                </span>
                                <div className="flex gap-2">
                                    <label className="cursor-pointer rounded-full p-2 hover:bg-slate-200">
                                        <Image className="h-6 w-6 text-green-500" />
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                                if (!e.target.files) {
                                                    return;
                                                }

                                                setData(
                                                    'images',
                                                    Array.from(e.target.files),
                                                );
                                                setData('type', 'photo');
                                            }}
                                        />
                                    </label>
                                    <label className="cursor-pointer rounded-full p-2 hover:bg-slate-200">
                                        <Video className="h-6 w-6 text-red-500" />
                                        <input
                                            type="file"
                                            accept="video/*"
                                            className="hidden"
                                            onChange={(e) => {
                                                if (!e.target.files) {
                                                    return;
                                                }

                                                setData(
                                                    'video',
                                                    e.target.files[0],
                                                );
                                                setData('type', 'video');
                                            }}
                                        />
                                    </label>
                                    <Smile className="h-6 w-6 cursor-pointer rounded-full p-2 text-yellow-500 hover:bg-slate-200" />
                                </div>
                            </div>

                            <div className="sticky bottom-0 flex-shrink-0 border-t bg-white p-4 shadow-[0_-2px_8px_rgba(0,0,0,0.08)]">
                                <button
                                    type="submit"
                                    disabled={
                                        processing ||
                                        (!data.content &&
                                            data.images.length === 0 &&
                                            !data.video)
                                    }
                                    className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500"
                                >
                                    {processing ? 'Posting...' : 'Post'}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
