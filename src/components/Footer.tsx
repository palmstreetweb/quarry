import { business } from "@/lib/business";
import { content } from "@/lib/content";

export default function Footer() {
  const { copyright, links } = content.footer;

  return (
    <footer className="bg-bg-section border-t border-ink/5 py-20 px-6 relative architectural-grid">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Left Column: Brand details */}
        <div className="max-w-md">
          <span className="font-serif text-xl font-normal tracking-[0.25em] text-ink uppercase block mb-4">
            {business.name}
          </span>
          <p className="font-sans text-sm text-ink-muted leading-relaxed max-w-sm">
            {business.tagline}
          </p>
        </div>

        {/* Right Column: Links and Socials */}
        <div className="flex flex-col sm:flex-row gap-12 lg:gap-24">
          {/* Navigation Links */}
          <div>
            <h4 className="font-sans text-xs font-bold tracking-widest text-accent uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-3">
              {content.nav.links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-sans text-xs font-bold uppercase tracking-widest text-ink-muted hover:text-ink transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-sans text-xs font-bold tracking-widest text-accent uppercase mb-4">
              Connect
            </h4>
            <ul className="space-y-3">
              {business.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs font-bold uppercase tracking-widest text-ink-muted hover:text-ink transition-colors"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto border-t border-ink/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-xs text-ink-muted">
          {copyright}
        </p>
        <div className="flex space-x-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-xs font-bold uppercase tracking-widest text-ink-muted hover:text-ink transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
