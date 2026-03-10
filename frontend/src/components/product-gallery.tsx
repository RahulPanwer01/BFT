"use client";

import { useState } from "react";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="rounded-[2rem] bg-white p-8 shadow-panel">
        <img src={active} alt={alt} className="mx-auto h-[26rem] w-full object-contain" />
      </div>
      <div className="flex gap-3">
        {images.map((image) => (
          <button
            type="button"
            key={image}
            onClick={() => setActive(image)}
            className={`rounded-[1.25rem] border p-3 ${active === image ? "border-ink bg-sand" : "border-slate-200 bg-white"}`}
          >
            <img src={image} alt={alt} className="h-16 w-16 object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}
