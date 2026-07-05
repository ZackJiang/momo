"use client";

import { useState } from "react";
import Image from "next/image";

type ProductImageGalleryProps = {
  images: string[];
  name: string;
};

export function ProductImageGallery({ images, name }: ProductImageGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <section className="space-y-3" aria-label="商品圖片">
      <div className="relative aspect-square overflow-hidden rounded-lg border border-slate-200 bg-white">
        <Image
          src={activeImage}
          alt={name}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
          priority
        />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveImage(image)}
            className={`relative aspect-square overflow-hidden rounded-md border bg-white ${
              activeImage === image ? "border-brand-600 ring-2 ring-brand-100" : "border-slate-200"
            }`}
            aria-label={`查看商品圖片 ${index + 1}`}
          >
            <Image
              src={image}
              alt={`${name} 圖片 ${index + 1}`}
              fill
              sizes="96px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
