import Image from "next/image";

type WhatsAppButtonProps = {
  phone: string; // international format WITHOUT + or spaces (e.g. "13015551234")
  message?: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
};

function buildWhatsAppLink(phone: string, message?: string) {
  const base = `https://wa.me/${phone}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export default function WhatsAppButton({
  phone,
  message = "Hi Danish, I came across your portfolio and would like to connect.",
  label = "WhatsApp",
  className = "",
  iconOnly = false,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppLink(phone, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className={`
        inline-flex items-center gap-2
        ${iconOnly ? "w-12 h-12 justify-center px-0" : "px-5 py-3"}
        rounded-full

        bg-emerald-400/15 backdrop-blur-lg
        border border-emerald-300/30

        text-emerald-100 font-medium
        shadow-lg

        hover:bg-emerald-400/25
        hover:shadow-[0_0_30px_rgba(16,185,129,0.35)]
        transition-all duration-300
        ${className}
      `}
    >
      <Image src={'/icons/whatsapp.png'} alt={'whatsapp'} width={20} height={20} />
      {!iconOnly && <span className="hidden sm:inline">{label}</span>}
    </a>
  );
}
