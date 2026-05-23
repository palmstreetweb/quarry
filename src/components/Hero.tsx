import Image from "next/image";
import { content } from "@/lib/content";

export default function Hero() {
  const { kicker, headline, ctaText, ctaHref, image } = content.hero;

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-stretch justify-between overflow-hidden pt-20 lg:pt-0 architectural-grid">
      {/* Left Column: Text & Typography */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16 lg:py-0 z-20 max-w-3xl lg:max-w-none">
        <div className="relative pl-6 lg:pl-10 border-l border-accent/30">
          <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-accent block mb-4 animate-fade-in">
            {kicker}
          </span>
          <h1 className="font-serif text-[clamp(2rem,4.5vw,3.75rem)] font-normal leading-[1.1] tracking-tight text-ink mb-6 animate-fade-in delay-100 uppercase">
            {headline}
          </h1>
          <p className="font-sans text-sm sm:text-base text-ink-muted leading-relaxed max-w-md mb-8 animate-fade-in delay-150">
            We excavate the spatial potential of natural environments, crafting modern concrete and stone structures in harmony with their geological origins.
          </p>
          <div className="animate-fade-in delay-200">
            <a
              href={ctaHref}
              className="inline-block font-sans text-xs sm:text-sm font-semibold tracking-widest uppercase bg-accent text-on-accent hover:bg-accent-hover px-8 py-4 border border-accent transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              {ctaText}
            </a>
          </div>
        </div>
      </div>

      {/* Right Column: Hero Image with Architectural Reveal */}
      <div className="relative w-full lg:w-[50vw] min-h-[55vh] lg:min-h-screen flex-shrink-0 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            className="object-cover object-center transition-transform duration-[2s] hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        {/* Subtle transition gradient on the image column edge */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent hidden lg:block z-10" />
      </div>
    </section>
  );
}
