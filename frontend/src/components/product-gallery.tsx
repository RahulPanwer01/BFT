"use client";

import { useState } from "react";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="border border-slate-200 bg-white p-8">
        <img src={active} alt={alt} className="mx-auto h-[26rem] w-full object-contain" />
      </div>
      <div className="flex gap-3">
        {images.map((image) => (
          <button
            type="button"
            key={image}
            onClick={() => setActive(image)}
            className={`border p-3 ${active === image ? "border-[#4A2236] bg-slate-50" : "border-slate-200 bg-white"}`}
          >
            <img src={image} alt={alt} className="h-16 w-16 object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}
