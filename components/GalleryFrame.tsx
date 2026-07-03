"use client";

import Image from "next/image";
import { useState } from "react";
import { EmptyAssetFrame } from "@/components/EmptyAssetFrame";

interface GalleryFrameProps {
    src?: string;
    title: string;
}

export function GalleryFrame({ src, title }: GalleryFrameProps) {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return <EmptyAssetFrame label="MATERIAŁ WIZUALNY" />;
    }

    return (
        <div className="overflow-hidden rounded-xl border border-cyan-200/20 bg-slate-900/60">
            <Image
                src={src}
                alt={title}
                width={1200}
                height={675}
                loading="lazy"
                onError={() => setFailed(true)}
                className="h-auto w-full object-cover transition duration-300 hover:scale-[1.02]"
            />
        </div>
    );
}