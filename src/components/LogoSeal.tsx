import { MarexMark } from "./MarexMark";

/** The MAREX mark inside rotating gold rings, with circular text. */
export function LogoSeal({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <div className="absolute inset-0 rounded-full border border-gold-500/35" />
      <div className="absolute inset-[8%] rounded-full border border-dashed border-gold-500/50" />
      <div className="absolute inset-[19%] rounded-full border border-gold-500/70 bg-[radial-gradient(circle,rgba(207,165,78,.18),transparent_70%)]" />
      <svg viewBox="0 0 520 520" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="seal-ring" d="M260 260 m-235 0 a235 235 0 1 1 470 0 a235 235 0 1 1 -470 0" />
        </defs>
        <text className="fill-gold-200 text-[11px] uppercase tracking-[6px]">
          <textPath href="#seal-ring">
            Original Maldive Fish · Sun cured · Hand chopped · Mawanella · Sri Lanka · Reg KG/MW/06354 ·
          </textPath>
        </text>
      </svg>
      <MarexMark
        title="MAREX"
        className="absolute left-1/2 top-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 text-gold-500 drop-shadow-[0_0_40px_rgba(207,165,78,.5)]"
      />
      <span className="absolute left-[6%] top-[38%] h-2.5 w-2.5 rounded-full bg-gold-200 shadow-[0_0_14px_#cfa54e]" />
      <span className="absolute right-[12%] top-[17%] h-2.5 w-2.5 rounded-full bg-gold-200 shadow-[0_0_14px_#cfa54e]" />
      <span className="absolute bottom-[12%] right-[20%] h-2.5 w-2.5 rounded-full bg-gold-200 shadow-[0_0_14px_#cfa54e]" />
    </div>
  );
}
