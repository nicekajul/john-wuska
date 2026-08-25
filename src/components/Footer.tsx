import { navItems, siteConfig, socialLinks } from "../data/site";
import { smoothScrollToHash } from "../lib/smoothScroll";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/30 bg-navy-dark py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(event) => smoothScrollToHash(event, "#home")}
          className="flex flex-col items-center font-sans leading-tight text-cream"
          aria-label={`${siteConfig.authorName} — back to home`}
        >
          <span className="text-2xl font-semibold tracking-wide sm:text-3xl">
            {siteConfig.wordmarkLine1}
          </span>
          <span className="text-sm font-medium tracking-[0.2em] text-cream/60 sm:text-base">
            {siteConfig.wordmarkLine2}
          </span>
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(event) => smoothScrollToHash(event, item.href)}
                  className="text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-4">
          {socialLinks.map((social) => (
            <li key={social.kind}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-full text-cream/70 transition-colors hover:text-gold"
              >
                <SocialIcon kind={social.kind} className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#home"
          onClick={(event) => smoothScrollToHash(event, "#home")}
          className="text-xs font-medium uppercase tracking-wide text-cream/50 transition-colors hover:text-gold"
        >
          Back to top ↑
        </a>

        <div className="w-full border-t border-cream/10 pt-3 text-xs text-cream/50">
          <p>
            &copy; {year} {siteConfig.authorName}. All rights reserved. · Powered by{" "}
            {siteConfig.poweredByName}
          </p>
        </div>
      </div>
    </footer>
  );
}
