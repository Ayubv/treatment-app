import React from "react";
import type { Media } from "@/types";

interface Props {
    media: Media[];
}

export default function MediaGrid({ media }: Props) {
    if (!media || media.length === 0) {
        return null;
    }

    const count = media.length;

    const gridClass =
        count === 1
            ? "grid-cols-1"
            : count === 2
            ? "grid-cols-2"
            : count === 3
            ? "grid-cols-2"
            : "grid-cols-2";

    return (
        <div className={`grid ${gridClass} gap-1 bg-gray-100`}>
            {media.slice(0, 4).map((item, index) => {
                const isLarge =
                    count === 3 && index === 0;

                const hiddenCount = count - 4;

                return (
                    <div
                        key={item.id}
                        className={`relative overflow-hidden bg-black ${
                            isLarge ? "row-span-2" : ""
                        }`}
                    >
                        {item.type === "image" ? (
                            <img
                                src={`/storage/${item.file}`}
                                alt=""
                                className="h-full w-full object-cover transition duration-300 hover:scale-105"
                            />
                        ) : (
                            <video
                                controls
                                className="h-full w-full object-cover"
                            >
                                <source
                                    src={`/storage/${item.file}`}
                                />
                            </video>
                        )}

                        {count > 4 && index === 3 && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-3xl font-bold text-white">
                                +{hiddenCount}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}