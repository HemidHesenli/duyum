"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useTransition } from "react";

export function SideNav({ items }: { items: { href: string; label: string; icon: string; badge?: number }[] }) {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col">
      {items.map((it) => {
        const active = it.href === "/admin" ? pathname === "/admin" : pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-2.5 text-sm whitespace-nowrap transition ${
              active ? "bg-cream font-bold text-olive" : "text-cream/80 hover:bg-cream/10"
            }`}
          >
            <span aria-hidden>{it.icon}</span>
            <span className="flex-1">{it.label}</span>
            {!!it.badge && <span className="rounded-full bg-sun px-2 py-0.5 text-xs font-bold text-ink">{it.badge}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

/** Status seçimi: dəyişən kimi serverə yazılır */
export function StatusSelect({
  value,
  options,
  action,
}: {
  value: string;
  options: { value: string; label: string; tone: string }[];
  action: (status: string) => Promise<void>;
}) {
  const [pending, start] = useTransition();
  const current = options.find((o) => o.value === value);
  return (
    <select
      aria-label="Status"
      value={value}
      disabled={pending}
      onChange={(e) => {
        const v = e.target.value;
        start(() => action(v));
      }}
      className={`rounded-full border-0 px-3 py-1.5 text-xs font-bold ring-1 ring-olive/10 disabled:opacity-50 ${current?.tone ?? ""}`}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** İki addımlı silmə: əvvəl "Sil", sonra "Əminsən? Bəli" (brauzer pəncərəsi açılmır) */
export function ConfirmDelete({ action, label = "Sil" }: { action: () => Promise<void>; label?: string }) {
  const [ask, setAsk] = useState(false);
  const [pending, start] = useTransition();
  if (!ask) {
    return (
      <button type="button" onClick={() => setAsk(true)} className="rounded-full px-3 py-1.5 text-xs font-bold text-terra-dark hover:bg-[#f7e4d6]">
        {label}
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs">
      <span className="text-olive/60">Əminsən?</span>
      <button
        type="button"
        disabled={pending}
        onClick={() => start(() => action())}
        className="rounded-full bg-terra px-3 py-1.5 font-bold text-white disabled:opacity-50"
      >
        {pending ? "…" : "Bəli, sil"}
      </button>
      <button type="button" onClick={() => setAsk(false)} className="rounded-full px-2 py-1.5 text-olive/60 hover:text-olive">
        Xeyr
      </button>
    </span>
  );
}

export function ActiveToggle({ active, action }: { active: boolean; action: (v: boolean) => Promise<void> }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      disabled={pending}
      onClick={() => start(() => action(!active))}
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-50 ${
        active ? "bg-[#e6e9dc] text-moss" : "bg-sand text-olive/60"
      }`}
    >
      <span className={`h-2.5 w-2.5 rounded-full ${active ? "bg-moss" : "bg-olive/30"}`} />
      {active ? "Saytda görünür" : "Gizlədilib"}
    </button>
  );
}
