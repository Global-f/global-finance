"use client";

const DEFAULT_MESSAGE =
  "Bonjour GLOBAL FINANCE, je souhaite recevoir des informations générales.";

export default function WhatsAppButton() {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+593993233609";
  const digitsOnly = rawNumber.replace(/\D/g, "");
  const href = `https://wa.me/${digitsOnly}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter GLOBAL FINANCE sur WhatsApp"
      title="Contacter GLOBAL FINANCE sur WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 focus-visible:scale-105"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-1.7-.4-3.6-1.6-4.9-3.5-.7-1-1.2-2.1-1.2-3.2 0-.7.3-1.3.7-1.7.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.5l-.4.5c-.1.2-.2.3 0 .6.6 1 1.3 1.7 2.4 2.2.3.1.4.1.6-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.3.2.3.3.3.5-.1.2-.1.4-.2.7Z" />
      </svg>
    </a>
  );
}
