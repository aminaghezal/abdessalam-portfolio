import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Double-Frame Image.
 *
 * Two stacked frames simulate gallery matting:
 *   outer = gold border
 *   inner = obsidian inset (3-4px) before the photo
 *
 * Default state: grayscale → on hover, color returns + subtle gold glow.
 * Pass `colorByDefault` to skip the grayscale-to-color treatment for hero
 * imagery where you want full saturation right away.
 */

interface DoubleFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  colorByDefault?: boolean;
  priority?: boolean;
  /** Optional caption rendered below in pewter, all-caps */
  caption?: string;
}

export function DoubleFrame({
  src,
  alt,
  width,
  height,
  className,
  colorByDefault = false,
  priority = false,
  caption,
}: DoubleFrameProps) {
  return (
    <figure className={cn("group relative inline-block", className)}>
      {/* Outer gold frame */}
      <div className="border-2 border-gold/80 p-1 transition-all duration-500 group-hover:border-gold group-hover:shadow-glow-md">
        {/* Inner obsidian inset */}
        <div className="border-2 border-obsidian bg-obsidian">
          <div className="relative overflow-hidden">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              priority={priority}
              className={cn(
                "block w-full h-auto transition-all duration-700 ease-out",
                colorByDefault
                  ? "grayscale-0"
                  : "grayscale group-hover:grayscale-0",
                "group-hover:scale-[1.03]",
              )}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Gold tint on hover — subtle warming */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-overlay bg-gold/0 group-hover:bg-gold/10 transition-colors duration-700"
            />
          </div>
        </div>
      </div>

      {caption && (
        <figcaption className="mt-3 text-xs uppercase tracking-deco text-pewter font-body text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
