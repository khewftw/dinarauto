import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <svg {...base} width="14" height="14" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Play(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" {...props}>
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base} width="15" height="15" {...props}>
      <path d="M16.5 13.8c-1 0-2-.2-2.9-.5a1 1 0 0 0-1 .24l-1.3 1.3a14 14 0 0 1-5.9-5.9l1.3-1.3a1 1 0 0 0 .24-1A9 9 0 0 1 6.2 3.5 1 1 0 0 0 5.2 2.5H3.3a1 1 0 0 0-1 1.1A16.7 16.7 0 0 0 16.4 17.7a1 1 0 0 0 1.1-1v-1.9a1 1 0 0 0-1-1Z" />
    </svg>
  );
}

/* Abstract UI marks for the overview list ------------------------------- */
export function MarkChevrons(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <path d="m7 8 4 4-4 4" />
      <path d="m13 8 4 4-4 4" />
    </svg>
  );
}

export function MarkAperture(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v6M12 14v6M4 12h6M14 12h6" />
    </svg>
  );
}

export function MarkHex(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <path d="M12 4 4 8.5v7L12 20l8-4.5v-7L12 4Z" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  );
}

export function MarkRing(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2.4" />
    </svg>
  );
}

export function Star(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" {...props}>
      <path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.9l-5.8 3.07 1.1-6.47L2.6 9.35l6.5-.95L12 2.5Z" />
    </svg>
  );
}

/* Social --------------------------------------------------------------- */
export function YouTube(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" {...props}>
      <path d="M23 12s0-3.4-.4-5a2.6 2.6 0 0 0-1.8-1.8C19.1 4.8 12 4.8 12 4.8s-7.1 0-8.8.4A2.6 2.6 0 0 0 1.4 7C1 8.6 1 12 1 12s0 3.4.4 5a2.6 2.6 0 0 0 1.8 1.8c1.7.4 8.8.4 8.8.4s7.1 0 8.8-.4A2.6 2.6 0 0 0 22.6 17c.4-1.6.4-5 .4-5Zm-13 3.2V8.8l5.4 3.2-5.4 3.2Z" />
    </svg>
  );
}

export function Telegram(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" {...props}>
      <path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.8 8.8-7.9c.4-.3-.1-.5-.6-.2L6.7 13.4l-4.7-1.5c-1-.3-1-.9.2-1.4L20.6 3c.8-.3 1.6.2 1.3 1.3Z" />
    </svg>
  );
}

export function VK(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" {...props}>
      <path d="M12.8 16.4c-5.5 0-8.9-3.8-9-10.1h2.8c.1 4.6 2.1 6.5 3.7 6.9V6.3h2.6v4c1.6-.2 3.2-1.9 3.8-4h2.6c-.4 2.6-2.1 4.3-3.3 5 1.2.6 3.1 2.1 3.9 5.1h-2.9c-.6-1.9-2.1-3.4-4.1-3.6v3.6h-.9Z" />
    </svg>
  );
}

export function Instagram(props: IconProps) {
  return (
    <svg {...base} width="15" height="15" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Facebook(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" {...props}>
      <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v1.9H8v3h2.6V21H14v-9.5h2.5l.4-3H14Z" />
    </svg>
  );
}
