import Link from "next/link";

interface LogoProps {
  size?: number;
  showText?: boolean;
}

export default function Logo({ size = 36, showText = true }: LogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5"
      aria-label="GLOBAL FINANCE — Accueil"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="24" cy="24" r="22" stroke="#C9A227" strokeWidth="2.5" />
        <path
          d="M14 30 L20 22 L26 26 L34 16"
          stroke="#C9A227"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="34" cy="16" r="2.5" fill="#E0C57A" />
        <path d="M12 34 H36" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {showText && (
        <span className="flex flex-col leading-tight">
          <span className="font-serif text-lg font-semibold tracking-wide text-white">
            GLOBAL <span className="text-or">FINANCE</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">
            Accompagnement · Information
          </span>
        </span>
      )}
    </Link>
  );
}
