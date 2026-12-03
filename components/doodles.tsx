import { cn } from "@/lib/cn";

type DoodleProps = { className?: string };

/* Api Kayangan Api: satu-satunya gerak yang berjalan terus, karena maknanya api abadi. */
export function ApiKayangan({ className, bara = true }: DoodleProps & { bara?: boolean }) {
  return (
    <svg viewBox="0 0 100 140" className={cn("overflow-visible", className)} aria-hidden="true">
      {bara ? (
        <g>
          <circle className="anim-bara fill-lampu" cx="40" cy="30" r="3" />
          <circle className="anim-bara fill-api" style={{ animationDelay: "0.8s" }} cx="60" cy="24" r="2.5" />
          <circle className="anim-bara fill-lampu" style={{ animationDelay: "1.6s" }} cx="52" cy="34" r="2" />
        </g>
      ) : null}
      <g className="anim-api">
        <path
          className="fill-api stroke-kayu"
          strokeWidth="2.5"
          strokeLinejoin="round"
          d="M50 8C62 32 86 48 84 82C82 110 66 126 50 126C34 126 16 112 16 84C16 62 30 52 36 34C40 48 44 54 50 58C50 42 46 26 50 8Z"
        />
        <path
          className="fill-lampu"
          d="M50 54C58 68 70 78 68 98C66 114 58 120 50 120C42 120 32 112 32 98C32 86 40 80 44 70C46 78 48 82 52 84C52 74 50 64 50 54Z"
        />
      </g>
      <path
        className="fill-pasir-tua stroke-kayu"
        strokeWidth="2.5"
        strokeLinejoin="round"
        d="M6 134C10 122 22 118 34 124C40 116 58 116 66 124C78 118 92 122 94 134Z"
      />
    </svg>
  );
}

export function DaunJati({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 60 82" className={className} aria-hidden="true">
      <g className="doodle">
        <path d="M30 4C50 14 58 36 50 58C44 72 36 76 30 76C24 76 16 72 10 58C2 36 10 14 30 4Z" />
        <path d="M30 8V80" />
        <path d="M30 26L44 18M30 26L16 18M30 42L48 34M30 42L12 34M30 58L44 52M30 58L16 52" />
      </g>
    </svg>
  );
}

export function Gelombang({ className, alir = false }: DoodleProps & { alir?: boolean }) {
  return (
    <svg viewBox="0 0 200 24" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        className={cn("doodle", alir && "anim-alir")}
        d="M0 12Q12 2 25 12T50 12T75 12T100 12T125 12T150 12T175 12T200 12"
      />
    </svg>
  );
}

export function BukitKendeng({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 400 48" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 48V30C30 14 60 12 92 26C122 40 150 8 190 10C230 12 252 36 290 30C322 24 352 6 400 20V48Z"
      />
    </svg>
  );
}

export function Cicak({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 60 100" className={className} aria-hidden="true">
      <g className="doodle">
        <ellipse cx="30" cy="17" rx="8" ry="10" />
        <ellipse cx="30" cy="44" rx="9" ry="18" />
        <path d="M30 62C30 78 40 86 34 98" />
        <path d="M22 34L12 28L7 31M38 34L48 28L53 31M22 54L12 60L7 57M38 54L48 60L53 57" />
      </g>
      <circle cx="26.5" cy="13" r="1.8" className="fill-current" />
      <circle cx="33.5" cy="13" r="1.8" className="fill-current" />
    </svg>
  );
}

export function Perahu({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 60 44" className={className} aria-hidden="true">
      <path className="fill-api stroke-kayu" strokeWidth="2" strokeLinejoin="round" d="M30 6L46 24H30Z" />
      <path className="stroke-kayu" strokeWidth="2" d="M30 4V26" />
      <path
        className="fill-pasir stroke-kayu"
        strokeWidth="2"
        strokeLinejoin="round"
        d="M5 26H55L46 38H14Z"
      />
    </svg>
  );
}

export function Mahkota({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <path className="doodle" d="M6 34L10 10L22 24L30 6L38 24L50 10L54 34Z" />
      <path className="doodle" d="M8 34H52" />
    </svg>
  );
}

export function BukuPena({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 80 56" className={className} aria-hidden="true">
      <g className="doodle">
        <path d="M6 12C18 8 30 8 40 14C50 8 62 8 74 12V48C62 44 50 44 40 50C30 44 18 44 6 48Z" />
        <path d="M40 14V50" />
        <path d="M50 4L70 30L66 34L46 8Z" />
      </g>
    </svg>
  );
}

export function GelembungBicara({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 60 48" className={className} aria-hidden="true">
      <path className="doodle" d="M8 6H52V32H26L14 42V32H8Z" />
    </svg>
  );
}
