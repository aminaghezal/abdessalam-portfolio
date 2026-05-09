import { cn } from "@/lib/utils";

/**
 * Sunburst Radial — the Art Deco hero halo.
 *
 * Visual:
 *   1. A radial gradient haze (top-down)
 *   2. A series of thin gold rays fanning from center using SVG.
 *
 * Render absolutely-positioned inside a relative parent
 * (e.g. inside <Hero />). Pointer-events: none.
 */
export function SunburstRadial({ className }: { className?: string }) {
  // 16 rays evenly spaced
  const rays = Array.from({ length: 16 }, (_, i) => i * (360 / 16));

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden deco-sunburst",
        className,
      )}
    >
      <svg
        viewBox="0 0 1000 1000"
        className="absolute left-1/2 -translate-x-1/2 top-[-30%] w-[140vw] h-[140vw] max-w-none opacity-25 mix-blend-screen"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="rayFade" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="40%" stopColor="#D4AF37" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>
        {rays.map((deg) => (
          <line
            key={deg}
            x1="500"
            y1="500"
            x2="500"
            y2="0"
            stroke="url(#rayFade)"
            strokeWidth="1.2"
            transform={`rotate(${deg} 500 500)`}
          />
        ))}
        {/* Central gold dot */}
        <circle cx="500" cy="500" r="3" fill="#D4AF37" opacity="0.9" />
      </svg>
    </div>
  );
}
