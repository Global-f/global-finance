import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-nuit-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-white/60">
            Services d&apos;accompagnement et d&apos;information financière.
            Structure fictive de démonstration.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-or">Navigation</div>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><a href="/#services" className="transition hover:text-or">Services</a></li>
            <li><a href="/#programmes" className="transition hover:text-or">Programmes</a></li>
            <li><a href="/#temoignages" className="transition hover:text-or">Témoignages</a></li>
            <li><a href="/#faq" className="transition hover:text-or">FAQ</a></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-or">Légal</div>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/confidentialite" className="transition hover:text-or">
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="transition hover:text-or">
                Espace administrateur
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-or">Contact</div>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>Pichinchab65@gmail.com</li>
            <li>WhatsApp via bouton flottant</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} GLOBAL FINANCE — Informations claires, sans engagement, pour décideurs en Amérique et ailleurs.
      </div>    </footer>
  );
}
