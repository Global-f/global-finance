"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#programmes", label: "Programmes" },
  { href: "/#temoignages", label: "Témoignages" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-nuit-950/80 backdrop-blur">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
        aria-label="Navigation principale"
      >
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 transition hover:text-or"
            >
              {link.label}
            </a>
          ))}
          <Link href="/demande" className="btn-or text-sm">
            Faire une demande
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-nuit-950 px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="text-white/80 transition hover:text-or"
              >
                {link.label}
              </a>
            ))}
            <Link href="/demande" onClick={close} className="btn-or text-center text-sm">
              Faire une demande
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
