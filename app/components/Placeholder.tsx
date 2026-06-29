import type { CSSProperties } from "react";

/**
 * Temporary image placeholder block.
 * Renders a tonal gradient that matches the original photo's mood so the
 * layout still reads correctly, plus a clearly-temporary label so every slot
 * is easy to find and swap for a real asset later.
 */
type Props = {
  label: string;
  /** tonal gradient that echoes the original photo */
  tone?: string;
  className?: string;
  style?: CSSProperties;
  /** hide the floating label (for very small / decorative blocks) */
  hideLabel?: boolean;
  rounded?: boolean;
  /** real image source — when set, renders the photo instead of the gradient */
  src?: string;
  /** object-position for the photo */
  objectPosition?: string;
  /** drop the darkening vignette (use for light card photos) */
  flat?: boolean;
  /** load eagerly with high priority (use for above-the-fold LCP images) */
  priority?: boolean;
};

export const tones = {
  forest: "linear-gradient(135deg,#46523c 0%,#6a5a3e 45%,#2b2620 100%)",
  dustBrown: "linear-gradient(135deg,#8a6a44 0%,#5a4028 60%,#2e2118 100%)",
  olive: "linear-gradient(160deg,#3f3d2c 0%,#24231a 70%,#15140f 100%)",
  mud: "linear-gradient(135deg,#6f5538 0%,#3e2f1f 60%,#241a11 100%)",
  desert: "linear-gradient(120deg,#c89a5e 0%,#8a5f38 45%,#3a2a1c 100%)",
  silver: "linear-gradient(135deg,#d7d8d4 0%,#b9bcc0 45%,#7d8088 100%)",
  interior: "linear-gradient(135deg,#cdbfa6 0%,#9a8a6e 50%,#4a4338 100%)",
  field: "linear-gradient(120deg,#5e5a3a 0%,#7a6238 40%,#241d12 100%)",
  gray: "linear-gradient(135deg,#f0f0f0 0%,#e2e2e2 60%,#d4d4d4 100%)",
} as const;

const LIGHT = new Set<string>([tones.gray, tones.silver]);
const POSITIONED = /\b(absolute|fixed|sticky)\b/;

export default function Placeholder({
  label,
  tone = tones.forest,
  className = "",
  style,
  hideLabel = false,
  rounded = false,
  src,
  objectPosition = "center",
  flat = false,
  priority = false,
}: Props) {
  const light = LIGHT.has(tone) || flat;
  const positioned = POSITIONED.test(className);
  return (
    <div
      className={`ph ${positioned ? "" : "relative"} ${
        rounded ? "rounded-2xl" : ""
      } ${className}`}
      style={
        {
          background: src ? "#111" : tone,
          "--ph-vig":
            src && flat ? "transparent" : light ? "rgba(0,0,0,0.05)" : "rgba(0,0,0,0.32)",
          ...style,
        } as CSSProperties
      }
      role="img"
      aria-label={label}
    >
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={label}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition }}
        />
      )}
      {!hideLabel && !src && (
        <span
          className="ph-label"
          style={
            light
              ? {
                  background: "rgba(255,255,255,0.55)",
                  borderColor: "rgba(0,0,0,0.12)",
                  color: "rgba(0,0,0,0.6)",
                }
              : undefined
          }
        >
          {label}
        </span>
      )}
    </div>
  );
}
