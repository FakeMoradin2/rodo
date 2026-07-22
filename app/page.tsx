import DaysCounter from "./components/DaysCounter";
import FloatingHearts from "./components/FloatingHearts";
import LoveLetter from "./components/LoveLetter";
import PhotoGallery from "./components/PhotoGallery";
import ScrollReveal from "./components/ScrollReveal";
import StarMap from "./components/StarMap";
import Timeline from "./components/Timeline";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <FloatingHearts />

      <div className="relative z-10">
        {/* Hero */}
        <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <div className="hero-glow absolute inset-0" aria-hidden />

          <ScrollReveal>
            <p className="font-serif text-sm uppercase tracking-[0.3em] text-rose-400">
              Hecho con amor
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <h1 className="mt-4 font-script text-6xl leading-tight text-rose-600 md:text-8xl">
              Para ti,
              <br />
              <span className="text-rose-500">mi amor</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <p className="mt-6 max-w-md font-serif text-lg leading-relaxed text-rose-500/80 md:text-xl">
              Un pequeño rincón del internet donde guardo todo lo que siento por
              ti
            </p>
          </ScrollReveal>

          <ScrollReveal delay={600}>
            <div className="mt-10 animate-bounce text-3xl text-rose-400">
              ↓
            </div>
          </ScrollReveal>
        </section>

        {/* Counter */}
        <section className="px-6 py-16">
          <ScrollReveal>
            <DaysCounter />
          </ScrollReveal>
        </section>

        <Timeline />
        <PhotoGallery />
        <StarMap />
        <LoveLetter />

        {/* Footer */}
        <footer className="px-6 py-16 text-center">
          <ScrollReveal>
            <p className="font-script text-3xl text-rose-500 md:text-4xl">
              Te amo ♥
            </p>
            <p className="mt-3 font-serif text-sm text-rose-400/60">
              Con amor, Rodo — {new Date().getFullYear()}
            </p>
          </ScrollReveal>
        </footer>
      </div>
    </div>
  );
}
