import Image from "next/image";
import { content } from "@/lib/content";

export default function CTA() {
  const { heading, body, ctaText, ctaHref, backgroundImage } = content.cta;

  return (
    <section id="contact" className="relative py-28 lg:py-40 overflow-hidden border-b border-ink/5">
      {/* Background Image with warm basalt-tinted scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage.src}
          alt={backgroundImage.alt}
          fill
          className="object-cover object-center scale-105"
          sizes="100vw"
        />
        {/* Plaster/basalt custom scrim to guarantee WCAG contrast */}
        <div className="absolute inset-0 bg-[#121210]/75 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center scroll-reveal">
        <span className="font-sans text-xs font-semibold tracking-[0.25em] text-accent uppercase mb-6 block">
          03 / COLLABORATION
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ink tracking-tight uppercase mb-6 leading-tight">
          {heading}
        </h2>
        <p className="font-sans text-base text-ink-muted max-w-2xl mx-auto leading-relaxed mb-10">
          {body}
        </p>
        <div>
          <a
            href={ctaHref}
            className="inline-block font-sans text-xs sm:text-sm font-semibold tracking-widest uppercase bg-accent text-on-accent hover:bg-accent-hover px-10 py-4.5 border border-accent transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            {ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
