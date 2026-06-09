import { site } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={site.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
    >
      <svg viewBox="0 0 24 24">
        <path d="M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.4 5.2L2 22l4.8-1.4A10 10 0 0012 22c5.5 0 10-4.5 10-10S17.5 2 12 2zm5.1 14c-.2.6-1.1 1.1-1.8 1.3-.5.1-1.1.2-3.1-.7-2.6-1.1-4.3-3.7-4.5-3.9-.1-.2-1-1.4-1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.6-.3h.5c.1 0 .3-.1.5.4l.7 1.7c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.1 1.4 1.8 1 .9 1.8 1.2 2.1 1.3.3.1.4.1.6-.1l.8-.9c.2-.3.4-.2.7-.1l1.9.9c.3.1.4.2.5.3.1.1.1.6-.2 1.2z" />
      </svg>
    </a>
  );
}
