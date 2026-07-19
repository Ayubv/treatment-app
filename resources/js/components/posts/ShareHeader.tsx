import React from "react";
import { timeAgo } from "@/lib/utils/timeAgo";
import type { Share } from "@/types";

interface Props {
    share: Share;
}

export default function ShareHeader({ share }: Props) {
    if (!share?.post) {
        return null;
    }
    

    return (
        <div className="border-b border-slate-200 px-5 py-4">
            <div className="flex items-start gap-3">

                {/* Avatar */}
                <img
                    src={
                        share.user?.avatar
                            ? `/storage/${share.user.avatar}`
                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                  share.user?.name ?? "User"
                              )}`
                    }
                    alt={share.user?.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-slate-100"
                />

                {/* Info */}
                <div className="flex-1">

                    <div className="flex flex-wrap items-center gap-1 text-[15px]">

                        <span className="font-semibold text-slate-900">
                            {share.user?.name}
                        </span>

                        <span className="text-slate-500">
                            shared
                        </span>

                        <span className="font-medium text-slate-700">
                            {share.post.user?.name}
                        </span>

                        <span className="text-slate-500">
                            's post
                        </span>

                    </div>

                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">

                        <span>{timeAgo(share.created_at)}</span>

                        <span>•</span>

                        <span>🌐 Public</span>

                    </div>

                    {share.message && (
                        <p className="mt-3 whitespace-pre-line text-[15px] leading-6 text-slate-800">
                            {share.message}
                        </p>
                    )}

                </div>

            </div>
        </div>
    );
}