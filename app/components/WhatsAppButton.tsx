import { EMPRESA } from "@/lib/seo";

/** Prefilled so the first message already says where the contact came from. */
export const whatsappLink = (texto = "Olá! Vim pelo site da KFK Vistorias & Perícias e gostaria de pedir um orçamento.") =>
  `${EMPRESA.whatsapp}?text=${encodeURIComponent(texto)}`;

/** Floating WhatsApp shortcut on every page (it took the spot of the old back-to-top arrow). */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="solid"
      aria-label="Falar com a KFK pelo WhatsApp"
      className="fixed bottom-[5.25rem] right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-110 lg:bottom-[max(5.5vw,4.6rem)] lg:right-[2vw] lg:h-[3.4vw] lg:min-h-12 lg:w-[3.4vw] lg:min-w-12"
    >
      <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 lg:h-[1.8vw] lg:min-h-6 lg:min-w-6 lg:w-[1.8vw]" fill="currentColor">
        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6 1.9.8 2.7.9 3.6.8.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
      </svg>
    </a>
  );
}
