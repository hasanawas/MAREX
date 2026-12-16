// The MAREX swirl mark (logo), traced from the brand artwork.
export function MarexMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="245.342 36.075 58.511 49.781"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      fill="currentColor"
    >
      {title ? <title>{title}</title> : null}
      <path d="M289.046 77.592C270.279 76.557 265.743 72.210 275.438 64.551C266.361 58.934 259.761 61.528 258.073 69.817C257.140 85.856 284.806 81.782 289.046 77.592ZM286.108 56.179C276.254 57.054 271.351 70.685 285.829 74.813C297.677 77.484 303.853 58.187 294.175 46.459C295.893 49.743 296.458 53.343 295.871 57.259C292.763 65.224 284.546 62.618 286.108 56.179ZM261.509 59.161C271.681 56.006 273.442 63.434 281.699 54.691C280.534 50.260 276.486 48.300 269.555 48.812C274.057 45.745 275.968 42.071 275.289 37.790C255.794 36.075 245.342 59.678 256.490 73.531C254.409 65.702 258.992 59.942 261.509 59.161Z" />
    </svg>
  );
}

/** Logo lockup: swirl mark + MAREX wordmark. */
export function Logo({ className = "", markClass = "h-7 w-8", wordClass = "text-xl" }: { className?: string; markClass?: string; wordClass?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <MarexMark className={`text-gold-500 ${markClass}`} />
      <span className={`font-display font-semibold tracking-[0.4em] text-gold-200 ${wordClass}`}>MAREX</span>
    </span>
  );
}
