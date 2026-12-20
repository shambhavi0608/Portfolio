"use client";

/**
 * Minimal four-point editorial sparkle motif (used sparingly beside labels & dividers).
 */
export function SparkleMark({
  className = "h-3 w-3",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 0.5C8.35 4.8 11.2 7.65 15.5 8C11.2 8.35 8.35 11.2 8 15.5C7.65 11.2 4.8 8.35 0.5 8C4.8 7.65 7.65 4.8 8 0.5Z" />
    </svg>
  );
}

/**
 * Delicate hairline separator with a subtle centered four-point sparkle.
 */
export function HairlineDivider({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const lineClass =
    tone === "light"
      ? "bg-gradient-to-r from-transparent via-[#263650]/20 to-transparent"
      : "bg-gradient-to-r from-transparent via-[#C98BAF]/35 to-transparent";
  const iconClass =
    tone === "light" ? "h-2.5 w-2.5 text-[#C98BAF]" : "h-2.5 w-2.5 text-[#C98BAF]/85";

  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-4xl items-center gap-4 px-6 py-2"
    >
      <span className={`h-px flex-1 ${lineClass}`} />
      <SparkleMark className={iconClass} />
      <span className={`h-px flex-1 ${lineClass}`} />
    </div>
  );
}
