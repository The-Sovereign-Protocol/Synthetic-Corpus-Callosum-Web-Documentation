import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  lede,
  children,
  tone = "light",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t ${
        dark
          ? "border-zinc-800 bg-zinc-950 text-zinc-200"
          : "border-zinc-200 bg-white text-zinc-900"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 md:py-28">
        <header className="max-w-3xl">
          <div
            className={`mb-4 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase ${
              dark ? "text-violet-300/80" : "text-violet-700"
            }`}
          >
            <span
              className={`h-px w-8 ${dark ? "bg-violet-400/60" : "bg-violet-500"}`}
            />
            {eyebrow}
          </div>
          <h2
            className={`text-3xl leading-tight font-bold tracking-tight sm:text-4xl md:text-[2.6rem] ${
              dark ? "text-white" : "text-zinc-900"
            }`}
          >
            {title}
          </h2>
          {lede && (
            <p
              className={`mt-5 text-lg leading-relaxed ${
                dark ? "text-zinc-400" : "text-zinc-600"
              }`}
            >
              {lede}
            </p>
          )}
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-zinc-200 bg-white p-6 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function Mono({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-mono text-[0.82em] tracking-tight ${className}`}
    >
      {children}
    </span>
  );
}

export function Callout({
  label,
  children,
  tone = "violet",
}: {
  label: string;
  children: ReactNode;
  tone?: "violet" | "amber" | "emerald" | "sky";
}) {
  const tones: Record<string, string> = {
    violet:
      "border-violet-200 bg-violet-50/70 text-violet-950 [&_a]:text-violet-800",
    amber:
      "border-amber-200 bg-amber-50/70 text-amber-950 [&_a]:text-amber-800",
    emerald:
      "border-emerald-200 bg-emerald-50/70 text-emerald-950 [&_a]:text-emerald-800",
    sky: "border-sky-200 bg-sky-50/70 text-sky-950 [&_a]:text-sky-800",
  };
  return (
    <div className={`rounded-xl border p-5 text-sm leading-relaxed ${tones[tone]}`}>
      <div className="mb-1.5 text-[11px] font-bold tracking-[0.18em] uppercase opacity-70">
        {label}
      </div>
      <div>{children}</div>
    </div>
  );
}
