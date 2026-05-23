import Image from "next/image";
import { content } from "@/lib/content";

export default function About() {
  const { heading, body, ctaText, ctaHref, image } = content.about;

  return (
    <section id="about" className="py-24 lg:py-36 bg-bg px-6 relative overflow-hidden architectural-grid">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Text Side */}
        <div className="lg:col-span-6 flex flex-col justify-center scroll-reveal">
          <span className="font-sans text-xs font-semibold tracking-widest text-accent uppercase mb-4 block">
            01 / PERSPECTIVE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-8 uppercase leading-[1.15]">
            {heading}
          </h2>
          <p className="font-sans text-base text-ink-muted leading-relaxed mb-10 max-w-xl">
            {body}
          </p>
          <div>
            <a
              href={ctaHref}
              className="inline-block font-sans text-xs sm:text-sm font-semibold tracking-widest uppercase border border-ink text-ink hover:bg-ink hover:text-bg px-8 py-4 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              {ctaText}
            </a>
          </div>
        </div>

        {/* Photo Side with Slab Offset */}
        <div className="lg:col-span-6 relative w-full aspect-[4/5] sm:aspect-[3/2] lg:aspect-[4/5] scroll-reveal">
          {/* Solid backplate simulating a concrete slab shadow */}
          <div className="absolute inset-0 bg-bg-section border border-ink/5 translate-x-4 translate-y-4 lg:translate-x-6 lg:translate-y-6 z-0" />
          
          <div className="relative w-full h-full border border-ink/10 overflow-hidden z-10 bg-bg-section">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-1000 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
