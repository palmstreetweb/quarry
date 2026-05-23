import { content } from "@/lib/content";

export default function FAQ() {
  const { heading, items } = content.faq;

  return (
    <section id="faq" className="py-24 lg:py-36 bg-bg px-6 relative architectural-grid">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 scroll-reveal">
          <span className="font-sans text-xs font-semibold tracking-widest text-accent uppercase mb-4 block">
            04 / DIALOGUE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ink tracking-tight uppercase">
            {heading}
          </h2>
        </div>

        {/* Details/Summary Accordion */}
        <div className="flex flex-col border-t border-ink/10 scroll-reveal">
          {items.map((item, idx) => (
            <details
              key={idx}
              className="group border-b border-ink/10 py-7 cursor-pointer select-none"
            >
              <summary className="list-none flex items-center justify-between outline-none group-hover:text-accent transition-colors duration-300">
                <span className="font-serif text-lg sm:text-xl font-normal text-ink group-open:text-accent tracking-wide uppercase">
                  {item.question}
                </span>
                {/* Visual plus/minus indicator */}
                <svg
                  className="w-5 h-5 stroke-accent fill-none transition-transform duration-300 group-open:rotate-45"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    d="M12 5v14M5 12h14"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </summary>
              <div className="mt-5 font-sans text-sm sm:text-base text-ink-muted leading-relaxed pl-2 cursor-text select-text transition-all duration-300 animate-fade-in">
                <p className="max-w-2xl">{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
