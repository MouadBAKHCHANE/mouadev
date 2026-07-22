import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  tone?: "auto" | "light" | "dark";
};

export function Logo({ className, tone = "auto" }: LogoProps) {
  const wordColor =
    tone === "light"
      ? "text-brand-cream-100"
      : tone === "dark"
        ? "text-brand-ink-900"
        : "text-brand-ink-900 dark:text-brand-cream-100";
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-mono font-bold tracking-tight select-none",
        className
      )}
      aria-label="MouaDev"
    >
      <span className="text-brand-orange-500 mr-1">{"{"}</span>
      <span className={wordColor}>MouaDev</span>
      <span
        className="ml-0.5 inline-block w-[0.12em] self-stretch bg-brand-orange-500 cursor-blink"
        aria-hidden
      />
      <span className="text-brand-orange-500 ml-1">{"}"}</span>
    </span>
  );
}
