"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { PillButton } from "@/components/ui/PillButton";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-40 w-full transition-[padding] duration-[600ms] ease-[cubic-bezier(0.135,0.9,0.15,1)]",
          scrolled ? "px-2 pt-2 lg:px-4 lg:pt-3" : "px-2 pt-2 lg:px-6 lg:pt-5"
        )}
      >
        <header
          className={cn(
            "mx-auto flex items-center justify-between",
            "transition-[background-color,backdrop-filter,border-radius,max-width,padding] duration-[600ms] ease-[cubic-bezier(0.135,0.9,0.15,1)]",
            scrolled
              ? "max-w-4xl rounded-full bg-background/70 backdrop-blur-md border border-[var(--color-border)] px-3 py-2 lg:px-4 lg:py-2"
              : "max-w-[120rem] rounded-3xl bg-transparent border border-transparent px-4 py-3 lg:px-6 lg:py-3"
          )}
        >
          <Link
            href="/"
            className="flex items-center"
            onClick={() => setMobileOpen(false)}
          >
            <Logo className="text-lg lg:text-xl" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-wipe text-sm font-medium text-brand-ink-900/80 dark:text-brand-cream-100/80 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:gap-3">
            <ThemeToggle />
            <div className="hidden lg:block">
              <PillButton href="#contact" size="md">
                Book a Tech Audit
              </PillButton>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)]"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </header>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-background lg:hidden">
          <div className="mx-auto flex h-16 max-w-[120rem] items-center justify-between px-4">
            <Logo className="text-lg" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)]"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-col gap-6 px-6 pt-16 pb-12">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-4xl font-medium tracking-tight"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4">
              <PillButton href="#contact" size="lg">
                Book a Tech Audit
              </PillButton>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
