import ScrollReveal from "./ScrollReveal";
import { timeline } from "../data/love";

export default function Timeline() {
  return (
    <section className="relative px-6 py-20">
      <ScrollReveal className="mb-14 text-center">
        <h2 className="font-script text-4xl text-rose-500 md:text-5xl">
          Nuestra historia
        </h2>
        <p className="mt-3 font-serif text-lg text-rose-400/90">
          Los momentos que marcaron mi corazón
        </p>
      </ScrollReveal>

      <div className="relative mx-auto max-w-2xl">
        <div className="timeline-line absolute left-6 top-0 bottom-0 w-px md:left-1/2 md:-translate-x-px" />

        {timeline.map((event, index) => (
          <ScrollReveal key={event.title} delay={index * 150}>
            <div
              className={`relative mb-12 flex items-start gap-6 md:gap-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="hidden flex-1 md:block" />

              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-rose-500 text-xl shadow-lg shadow-rose-300/50 md:absolute md:left-1/2 md:-translate-x-1/2">
                {event.icon}
              </div>

              <div className="glass-card flex-1 p-6 md:max-w-[calc(50%-2.5rem)]">
                <p className="font-serif text-sm font-medium uppercase tracking-wider text-rose-400">
                  {event.date}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-rose-700">
                  {event.title}
                </h3>
                <p className="mt-2 leading-relaxed text-rose-600/80">
                  {event.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
