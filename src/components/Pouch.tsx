import { MarexMark } from "./MarexMark";

type Tone = "navy" | "green";

const sizes = {
  sm: { box: "h-[130px] w-[85px] sm:h-[230px] sm:w-[150px]", word: "text-[9px] sm:text-[15px]", sub: "text-[4px] sm:text-[6px]", w: "text-sm sm:text-xl" },
  md: { box: "h-[175px] w-[115px] sm:h-[310px] sm:w-[200px]", word: "text-[12px] sm:text-[20px]", sub: "text-[5px] sm:text-[7px]", w: "text-lg sm:text-[26px]" },
  lg: { box: "h-[215px] w-[140px] sm:h-[390px] sm:w-[250px]", word: "text-[15px] sm:text-[25px]", sub: "text-[6px] sm:text-[8px]", w: "text-xl sm:text-[32px]" },
};

const tones: Record<Tone, string> = {
  navy: "bg-[linear-gradient(100deg,#0b1150_0%,#18237a_35%,#0d1452_60%,#070b36_100%)]",
  green: "bg-[linear-gradient(100deg,#0a2d02_0%,#174d0a_35%,#0d3603_60%,#072101_100%)]",
};

/** A plain MAREX pouch, drawn in CSS (no printed label). */
export function Pouch({
  weight,
  size = "md",
  tone = "navy",
  className = "",
}: {
  weight: string;
  size?: keyof typeof sizes;
  tone?: Tone;
  className?: string;
}) {
  const s = sizes[size];
  return (
    <div
      className={`relative flex shrink-0 flex-col items-center overflow-hidden rounded-[18px_18px_26px_26px] text-gold-500 shadow-[inset_0_0_0_1px_rgba(241,216,156,.25),0_30px_50px_rgba(8,12,51,.35)] ${tones[tone]} ${s.box} ${className}`}
      role="img"
      aria-label={`MAREX Maldive Fish Chips ${weight} pouch`}
    >
      <span className="absolute inset-x-2.5 top-3.5 border-t border-dashed border-gold-200/50" />
      <span className="absolute inset-y-0 left-[22%] w-[16%] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <MarexMark className="mt-[30%] w-[36%]" />
      <span className={`mt-2.5 mr-[-0.38em] font-display font-semibold tracking-[0.38em] text-gold-200 ${s.word}`}>MAREX</span>
      <span className={`mt-1.5 uppercase tracking-[0.3em] text-gold-200/70 ${s.sub}`}>Maldive Fish Chips</span>
      <span className={`absolute bottom-2 font-display sm:bottom-4 text-gold-200 ${s.w}`}>{weight}</span>
    </div>
  );
}
