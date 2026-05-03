'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
    image: string;
    title: string;
}

export function ProductGallery({ image, title }: ProductGalleryProps) {
    // In a real app, this would take an array of images.
    // We'll mock thumbnails for now.
    const [activeImage, setActiveImage] = useState(image);

    return (
        <div className="space-y-4">
            <div className="aspect-square relative overflow-hidden rounded-lg border bg-muted">
                <Image
                    src={activeImage}
                    alt={title}
                    fill
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                />
            </div>
            <div className="flex gap-4 overflow-auto pb-2">
                {[image, image, image].map((img, i) => (
                    <button
                        key={i}
                        className={`relative flex-shrink-0 aspect-square w-20 rounded-md overflow-hidden border-2 ${activeImage === img && i === 0 ? 'border-primary' : 'border-transparent'}`}
                        onClick={() => setActiveImage(img)}
                    >
                        <Image
                            src={img}
                            alt="Thumbnail"
                            fill
                            className="object-cover w-full h-full"
                            sizes="80px"
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
