import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

type GameShellProps = {
  backHref: string;
  backLabel: string;
  title: string;
  subtitle?: string;
  current: number;
  total: number;
  children: ReactNode;
};

// The frame around every game: back button, title, progress bar.
export default function GameShell({ backHref, backLabel, title, subtitle, current, total, children }: GameShellProps) {
  const percent = Math.round((current / total) * 100);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6 sm:pt-10">
      <div className="mb-5 flex items-center gap-3">
        <Link
          href={backHref}
          aria-label={backLabel}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white hover:border-cyan"
        >
          <ChevronLeft size={20} />
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-xl font-extrabold sm:text-2xl">{title}</h1>
          {subtitle && <p className="truncate text-sm font-medium text-muted">{subtitle}</p>}
        </div>
        <span className="shrink-0 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-bold text-cyan">
          {Math.min(current + 1, total)}/{total}
        </span>
      </div>
      <div className="mb-6 h-2 rounded-full bg-line" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-2 rounded-full bg-cyan transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
      {children}
    </div>
  );
}
