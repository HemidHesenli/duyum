import Link from "next/link";
import type { Service } from "@/lib/types";

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden>
        <circle cx="20" cy="20" r="15" fill="#FDF0C8" stroke="#F6C343" strokeWidth="5" />
        <path d="M31 31 L42 42" stroke="#A86B43" strokeWidth="7" strokeLinecap="round" />
        {/* lensin içində kiçik ürək-göz */}
        <path
          d="M20 26 C 13 21, 13 15.5, 16.6 14.6 C 18.4 14.2, 19.6 15.2, 20 16.4 C 20.4 15.2, 21.6 14.2, 23.4 14.6 C 27 15.5, 27 21, 20 26 Z"
          fill="#6B4FA0"
        />
      </svg>
      <span
        className={`font-display text-[1.7rem] leading-none tracking-tight ${light ? "text-white" : "text-grape"}`}
      >
        duyum
      </span>
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "light" | "grape";
  className?: string;
}) {
  const styles = {
    primary: "bg-terra text-white hover:bg-terra-dark shadow-soft",
    grape: "bg-grape text-white hover:bg-grape-dark shadow-soft",
    ghost: "border-2 border-olive/15 text-olive hover:border-olive/40 bg-paper/60",
    light: "bg-white/90 text-olive hover:bg-white shadow-soft backdrop-blur",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-bold whitespace-nowrap transition active:scale-[0.97] ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5 text-sun" aria-label={`${n}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill={i < n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.8l-5.1 2.6 1-5.6-4.1-4 5.7-.8z" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}

/** Xidmətin vurğu rəngi */
export const toneClasses: Record<Service["tone"], { bg: string; soft: string; text: string; ring: string }> = {
  sun: { bg: "bg-sun", soft: "bg-sun-soft", text: "text-terra-dark", ring: "ring-sun" },
  grape: { bg: "bg-grape", soft: "bg-grape-soft", text: "text-grape", ring: "ring-grape" },
  terra: { bg: "bg-terra", soft: "bg-[#f7e4d6]", text: "text-terra-dark", ring: "ring-terra" },
  moss: { bg: "bg-moss", soft: "bg-[#e6e9dc]", text: "text-moss", ring: "ring-moss" },
};

export function SectionTitle({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-bold tracking-wide text-terra uppercase">{eyebrow}</p>
      )}
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-base leading-relaxed text-olive/80 sm:text-lg">{text}</p>}
    </div>
  );
}

export function WhatsappIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}
