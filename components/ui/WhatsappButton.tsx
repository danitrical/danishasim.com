import Image from "next/image";

type WhatsAppButtonProps = {
  phone: string;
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
        group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full
        transition-all duration-300
        bg-emerald-400/15 border border-emerald-400/30
        hover:bg-emerald-400/25 hover:border-emerald-400/60
        hover:shadow-[0_0_28px_rgba(16,185,129,0.3)]
        ${iconOnly ? "w-10 h-10 justify-center" : "px-5 py-2.5"}
        ${className}
      `}
    >
      {/* Shimmer sweep */}
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"
        style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.08), transparent)" }}
      />

      {/* Icon */}
      <span className="relative shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Image src="/icons/whatsapp.png" alt="" width={16} height={16} className="object-contain" />
      </span>

      {/* Label */}
      {!iconOnly && (
        <span className="relative hidden sm:inline text-sm font-semibold text-emerald-100 tracking-wide">
          {label}
        </span>
      )}
    </a>
  );
}