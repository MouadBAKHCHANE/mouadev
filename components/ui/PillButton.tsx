import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "dark";
type Size = "md" | "lg";

type PillButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

const variantStyles: Record<Variant, string> = {
  primary: "bg-brand-orange-500 text-white",
  ghost:
    "bg-transparent text-foreground border border-[var(--color-border)]",
  dark: "bg-brand-ink-900 text-brand-cream-100",
};

const sizeStyles: Record<Size, { pad: string; circle: string; text: string }> = {
  md: { pad: "px-5 py-2.5", circle: "h-9 w-9", text: "text-sm" },
  lg: { pad: "px-7 py-4", circle: "h-12 w-12", text: "text-base" },
};

export function PillButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: PillButtonProps) {
  const s = sizeStyles[size];
  const v = variantStyles[variant];
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center relative outline-none", className)}
      style={{ filter: "url(#buttonFilter)" }}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium leading-tight",
          v,
          s.pad,
          s.text
        )}
      >
        {children}
      </span>
      <span
        className={cn(
          "-ml-1 flex items-center justify-center rounded-full transform transition-transform duration-[0.9s] ease-[cubic-bezier(0.135,0.9,0.15,1)] group-hover:translate-x-2 group-hover:rotate-45",
          v,
          s.circle
        )}
        aria-hidden
      >
        <ArrowUpRight size={size === "lg" ? 22 : 18} strokeWidth={2} />
      </span>
    </Link>
  );
}
