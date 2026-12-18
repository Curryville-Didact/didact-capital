"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";

const links = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#industries", label: "Industries" },
  { href: "/calculator", label: "Estimator" },
  { href: "/apply", label: "Apply" },
  { href: "/blog", label: "Blog" },
];

export function Header({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!overlay) return;

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const solidOverlay = overlay && (scrolled || open);

  return (
    <header
      id="top"
      className={
        overlay
          ? `sticky top-0 z-50 border-b transition-colors ${
              solidOverlay ? "border-white/10 bg-navy-950/95 backdrop-blur" : "border-transparent bg-transparent"
            }`
          : "sticky top-0 z-50 border-b border-sand-200 bg-white/95 backdrop-blur"
      }
    >
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a
          href="/"
          aria-label="Didact Capital, home"
          className={`rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
            overlay ? "focus-visible:outline-gold-400" : "focus-visible:outline-navy-900"
          }`}
        >
          <Logo tone={overlay ? "light" : "default"} />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                overlay
                  ? "text-sm font-semibold text-gold-500 transition hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
                  : "text-sm font-semibold text-navy-800 transition hover:text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-900"
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border md:hidden ${
              overlay ? "border-white/30 text-gold-500" : "border-sand-300 text-navy-900"
            }`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className={
            overlay
              ? "border-t border-white/10 bg-navy-950/95 px-5 py-4 backdrop-blur md:hidden"
              : "border-t border-sand-200 px-5 py-4 md:hidden"
          }
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={
                    overlay
                      ? "block rounded-md px-2 py-3 text-base font-semibold text-gold-500 hover:bg-white/10 hover:text-gold-400"
                      : "block rounded-md px-2 py-3 text-base font-semibold text-navy-900 hover:bg-sand-50"
                  }
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
