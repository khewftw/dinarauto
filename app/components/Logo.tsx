/**
 * chinacar wordmark.
 * "china" in the current text colour, "car" in the brand accent.
 */
export default function Logo({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const color = variant === "dark" ? "var(--ink)" : "#ffffff";
  return (
    <span
      className={`select-none font-sans text-[1.18rem] font-extrabold lowercase leading-none tracking-[-0.02em] ${className}`}
      style={{ color }}
      aria-label="chinacar"
    >
      china<span style={{ color: "var(--accent)" }}>car</span>
    </span>
  );
}
