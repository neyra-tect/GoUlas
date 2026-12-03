import { useId } from "react";
import { cn } from "@/lib/cn";

type IkonProps = { className?: string };

/* Nyala api Kayangan Api bergradasi: logo GoUlas dan penanda nyala di checklist. */
export function LogoApi({ className, redup = false }: IkonProps & { redup?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 32 40" className={cn("overflow-visible", className)} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-luar`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f0582b" />
          <stop offset="0.6" stopColor="#ff8a3d" />
          <stop offset="1" stopColor="#ffcf70" />
        </linearGradient>
        <linearGradient id={`${id}-dalam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffe2a3" />
          <stop offset="1" stopColor="#fff8ea" />
        </linearGradient>
      </defs>
      <g opacity={redup ? 0.3 : 1}>
        <path
          fill={`url(#${id}-luar)`}
          d="M16 1C20 9 28 14 28 25C28 33 22.6 39 16 39C9.4 39 4 33 4 25.5C4 19 8.5 15.5 10.5 10C12 14.5 13.5 16.5 16 18C16 12.5 14.5 7 16 1Z"
        />
        <path
          fill={`url(#${id}-dalam)`}
          d="M16 19C18.6 23.5 22 26.5 22 31C22 34.6 19.4 37 16 37C12.6 37 10 34.6 10 31C10 28 12.4 26.3 13.6 23.6C14.4 25.6 15.2 26.6 16.6 27.3C16.6 24.6 16 21.8 16 19Z"
        />
      </g>
    </svg>
  );
}

/* Cicak dari legenda, digambar dengan garis. */
export function Cicak({ className }: IkonProps) {
  return (
    <svg viewBox="0 0 60 100" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="30" cy="17" rx="8" ry="10" />
        <ellipse cx="30" cy="44" rx="9" ry="18" />
        <path d="M30 62C30 78 40 86 34 98" />
        <path d="M22 34L12 28L7 31M38 34L48 28L53 31M22 54L12 60L7 57M38 54L48 60L53 57" />
      </g>
      <circle cx="26.5" cy="13" r="2" fill="currentColor" />
      <circle cx="33.5" cy="13" r="2" fill="currentColor" />
    </svg>
  );
}
