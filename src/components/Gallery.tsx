import Image from "next/image";
import { content } from "@/lib/content";

export default function Gallery() {
  const { heading, items } = content.gallery;

  return (
    <section id="services" className="py-24 lg:py-36 bg-bg-section px-6 border-y border-ink/5 relative architectural-grid">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 scroll-reveal">
          <span className="font-sans text-xs font-semibold tracking-widest text-accent uppercase mb-4 block">
            02 / WORKS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ink tracking-tight uppercase">
            {heading}
          </h2>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col bg-bg border border-ink/10 rounded-none overflow-hidden transition-all duration-500 hover:border-accent/40 group scroll-reveal"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-bg-section">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Asymmetrical Corner Tag */}
                <div className="absolute top-0 left-0 bg-bg border-r border-b border-ink/10 font-sans text-xs font-bold px-4 py-2 text-accent tracking-widest">
                  0{idx + 1}
                </div>
              </div>

              {/* Card content */}
              <div className="flex-1 p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-normal text-ink uppercase tracking-wider mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-ink-muted leading-relaxed mb-8">
                    {item.description}
                  </p>
                </div>
                <div className="pt-6 border-t border-ink/10">
                  <a
                    href={item.link}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-accent hover:text-ink transition-colors duration-300"
                  >
                    EXCAVATE DETAIL
                    <svg
                      className="ml-3 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
