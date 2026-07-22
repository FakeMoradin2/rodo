"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { loveLetter } from "../data/love";

export default function LoveLetter() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="px-6 py-20">
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <h2 className="font-script text-4xl text-rose-500 md:text-5xl">
          Una carta para ti
        </h2>
        <p className="mt-3 font-serif text-lg text-rose-400/90">
          Toca el corazón para abrirla
        </p>

        <div className="mt-10">
          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="heart-button group mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-600 text-5xl text-white shadow-xl shadow-rose-400/40 transition hover:scale-110"
              aria-label="Abrir carta de amor"
            >
              <span className="transition-transform group-hover:scale-125">♥</span>
            </button>
          ) : (
            <div className="letter-paper mx-auto max-w-lg rounded-2xl p-8 text-left shadow-xl md:p-12">
              {loveLetter.split("\n\n").map((paragraph) => (
                <p
                  key={paragraph.slice(0, 30)}
                  className="mb-4 font-serif leading-relaxed text-rose-800/90 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
