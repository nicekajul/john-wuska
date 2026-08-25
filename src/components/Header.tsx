import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { navItems, siteConfig } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { smoothScrollToHash } from "../lib/smoothScroll";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(navItems.map((item) => item.href.slice(1)));

  // Close the mobile menu on route/hash change or resize back to desktop.
  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  // Closing the mobile dropdown reflows the page; if that happens after the
  // native hash jump starts, it cuts the smooth-scroll animation short. So
  // we close it first, then drive the scroll ourselves.
  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    smoothScrollToHash(event, href, () => setMenuOpen(false));
  }

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/80 shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, "#home")}
          className="flex flex-col items-center text-center font-sans leading-tight text-navy"
          aria-label={`${siteConfig.authorName} — home`}
        >
          <span className="text-lg font-semibold tracking-wide sm:text-xl">
            {siteConfig.wordmarkLine1}
          </span>
          <span className="text-xs font-medium tracking-[0.2em] text-navy/60 sm:text-sm">
            {siteConfig.wordmarkLine2}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-block border-b-2 pb-1 text-sm font-medium tracking-wide transition-colors ${
                      isActive
                        ? "border-gold text-navy"
                        : "border-transparent text-navy/70 hover:border-gold/50 hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full text-navy md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {menuOpen ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="absolute inset-x-0 top-full border-t border-navy/10 bg-cream shadow-md md:hidden"
        >
          <ul className="flex flex-col px-4 py-2 sm:px-6">
            {navItems.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleNavClick(event, item.href)}
                    className={`flex min-h-11 items-center border-l-2 pl-3 text-base font-medium ${
                      isActive
                        ? "border-gold text-navy"
                        : "border-transparent text-navy/70"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
