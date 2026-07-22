"use client";

import Image from "next/image";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { photos } from "../data/love";

export default function PhotoGallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="px-6 py-20">
      <ScrollReveal className="mb-14 text-center">
        <h2 className="font-script text-4xl text-rose-500 md:text-5xl">
          Nuestros recuerdos
        </h2>
        <p className="mt-3 font-serif text-lg text-rose-400/90">
          Cada foto guarda un pedacito de nosotros
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelected(index)}
              className={`photo-card group w-full overflow-hidden rounded-2xl shadow-md shadow-rose-200/50 transition-transform hover:scale-[1.03] ${
                index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={600}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </button>
          ))}
        </div>
      </ScrollReveal>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          onKeyDown={(e) => e.key === "Escape" && setSelected(null)}
          role="dialog"
          aria-modal
        >
          <button
            type="button"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-2xl text-white transition hover:bg-white/30"
            onClick={() => setSelected(null)}
            aria-label="Cerrar"
          >
            ×
          </button>
          <div
            className="relative max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[selected].src}
              alt={photos[selected].alt}
              width={900}
              height={900}
              className="max-h-[85vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
