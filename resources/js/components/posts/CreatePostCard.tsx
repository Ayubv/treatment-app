
import { usePage } from "@inertiajs/react";
import { motion } from 'framer-motion';
import { Clapperboard, Image, Smile, Video } from 'lucide-react';

import { useRef } from 'react'; // 1. Import useRef


interface Props {
    onCreate?: (
        actionType: "post" | "live" | "photo" | "reel" | "feeling",
    ) => void;

    onFileSelect?: (
        file: File,
        type: "photo" | "video",
    ) => void;
}





export default function CreatePostCard({
    onCreate,
    onFileSelect,
}: Props) {
    // 2. Create refs for the hidden inputs
    const photoInputRef = useRef<HTMLInputElement>(null);
    const videoInputRef = useRef<HTMLInputElement>(null);

     const { auth } = usePage().props as any;
      const user = auth.user;

    //const actionButtonClass = 'flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 transition hover:bg-slate-100 text-slate-600';

  return (
    <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition hover:shadow-lg"
    >
        {/* Hidden Inputs */}
        <div className="absolute h-0 w-0 overflow-hidden">
            <input
                type="file"
                ref={photoInputRef}
                accept="image/*"
                onChange={(e) =>
                    e.target.files?.[0] &&
                    onFileSelect?.(e.target.files[0], "photo")
                }
            />

            <input
                type="file"
                ref={videoInputRef}
                accept="video/*"
                onChange={(e) =>
                    e.target.files?.[0] &&
                    onFileSelect?.(e.target.files[0], "video")
                }
            />
        </div>

        <div className="p-5">
            {/* Top */}
            <div className="flex items-center gap-4">
                <img
                    src={
                        user.avatar ??
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            user.name
                        )}&background=e2e8f0&color=64748b`
                    }
                    alt={user.name}
                    className="h-12 w-12 rounded-full border-2 border-white object-cover shadow ring-2 ring-slate-100"
                />

                <button
                    type="button"
                    onClick={() => onCreate?.("post")}
                    className="flex-1 rounded-full bg-slate-100 px-5 py-3 text-left text-[15px] text-slate-500 transition-all duration-200 hover:bg-slate-200"
                >
                    What's on your mind,{" "}
                    <span className="font-semibold text-slate-700">
                        {user.name.split(" ")[0]}
                    </span>
                    ?
                </button>
            </div>

            {/* Divider */}
            <div className="my-5 border-t border-slate-200" />

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {/* Live */}
                <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="group flex items-center justify-center gap-2 rounded-xl p-3 transition hover:bg-red-50"
                >
                    <div className="rounded-full bg-red-100 p-2 transition group-hover:scale-110">
                        <Video className="h-5 w-5 text-red-500" />
                    </div>

                    <span className="text-sm font-medium text-slate-700">
                        Live
                    </span>
                </button>

                {/* Photo */}
                <button
                    onClick={() => photoInputRef.current?.click()}
                    className="group flex items-center justify-center gap-2 rounded-xl p-3 transition hover:bg-green-50"
                >
                    <div className="rounded-full bg-green-100 p-2 transition group-hover:scale-110">
                        <Image className="h-5 w-5 text-green-600" />
                    </div>

                    <span className="text-sm font-medium text-slate-700">
                        Photo
                    </span>
                </button>

                {/* Reel */}
                <button
                    onClick={() => videoInputRef.current?.click()}
                    className="group flex items-center justify-center gap-2 rounded-xl p-3 transition hover:bg-purple-50"
                >
                    <div className="rounded-full bg-purple-100 p-2 transition group-hover:scale-110">
                        <Clapperboard className="h-5 w-5 text-purple-600" />
                    </div>

                    <span className="text-sm font-medium text-slate-700">
                        Reel
                    </span>
                </button>

                {/* Feeling */}
                <button
                    onClick={() => onCreate?.("feeling")}
                    className="group flex items-center justify-center gap-2 rounded-xl p-3 transition hover:bg-yellow-50"
                >
                    <div className="rounded-full bg-yellow-100 p-2 transition group-hover:scale-110">
                        <Smile className="h-5 w-5 text-yellow-500" />
                    </div>

                    <span className="text-sm font-medium text-slate-700">
                        Feeling
                    </span>
                </button>
            </div>
        </div>
    </motion.div>
);
}
