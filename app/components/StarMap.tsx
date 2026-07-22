"use client";

import ScrollReveal from "./ScrollReveal";
import StarMapChart from "./StarMapChart";
import { starMap } from "../data/love";

const SECTION_HEARTS = [
  { top: "6%", left: "8%", size: 16 },
  { top: "12%", right: "10%", size: 14 },
  { top: "28%", left: "5%", size: 12 },
  { top: "22%", right: "6%", size: 18 },
  { top: "55%", left: "7%", size: 14 },
  { top: "48%", right: "8%", size: 12 },
  { top: "72%", left: "12%", size: 16 },
  { top: "68%", right: "11%", size: 14 },
];

export default function StarMap() {
  return (
    <section className="star-map-section relative overflow-hidden px-6 py-28">
      {SECTION_HEARTS.map((heart, i) => (
        <span
          key={i}
          className="pointer-events-none absolute text-rose-400/60"
          style={{
            top: heart.top,
            left: heart.left,
            right: heart.right,
            fontSize: heart.size,
          }}
          aria-hidden
        >
          ♥
        </span>
      ))}

      <ScrollReveal className="relative z-10 mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-[1.75rem] leading-snug text-[#7a2048] md:text-[2.15rem]">
          {starMap.title}
        </h2>

        <p className="mt-5 font-serif text-[0.95rem] text-rose-400/80 md:text-base">
          {starMap.date} · {starMap.event}
        </p>

        <p className="star-map-quote mx-auto mt-10 max-w-xl font-serif text-[1.35rem] italic leading-relaxed md:text-[1.55rem]">
          &ldquo;{starMap.quote}&rdquo;
        </p>

        <p className="mt-4 text-lg text-rose-400/70" aria-hidden>
          ♥
        </p>

        <div className="star-map-card mx-auto mt-8 max-w-2xl overflow-hidden rounded-[1.75rem]">
          <StarMapChart />
        </div>

        <p className="mt-3 font-serif text-xs text-rose-400/55 md:text-sm">
          Arrastra para explorar el cielo · scroll o pellizca para acercar
        </p>

        <p className="mt-4 font-serif text-xs tracking-wide text-rose-400/60 md:text-sm">
          Mapa estelar · {starMap.location} · {starMap.date} a las{" "}
          {starMap.time}
        </p>
      </ScrollReveal>
    </section>
  );
}
