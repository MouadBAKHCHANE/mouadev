import Link from "next/link";
import { ArrowUp, MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { PillButton } from "@/components/ui/PillButton";

function XIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
function LinkedinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.1c-3.2.69-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.9-.39s1.98.13 2.9.39c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.25 5.68.41.35.78 1.05.78 2.12v3.15c0 .31.21.67.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}
function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.81.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.81-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.81-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.81.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.77.13 4.9.33 4.14.63c-.79.3-1.46.71-2.13 1.38S.93 3.35.63 4.14c-.3.76-.5 1.63-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.3.79.71 1.46 1.38 2.13.67.67 1.34 1.08 2.13 1.38.76.3 1.63.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56.79-.3 1.46-.71 2.13-1.38.67-.67 1.08-1.34 1.38-2.13.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91-.3-.79-.71-1.46-1.38-2.13-.67-.67-1.34-1.08-2.13-1.38-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 12 8a4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
    </svg>
  );
}
function DribbbleIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm7.93 5.52a10.3 10.3 0 0 1 2.35 6.5c-.34-.07-3.73-.76-7.14-.33-.08-.17-.15-.35-.23-.53-.21-.49-.44-.99-.68-1.48 3.78-1.54 5.5-3.76 5.7-4.16zM12 2.14c2.6 0 4.99.98 6.81 2.58-.17.24-1.72 2.32-5.36 3.68a65.3 65.3 0 0 0-3.83-5.97A9.9 9.9 0 0 1 12 2.14zM7.29 3.22a77.8 77.8 0 0 1 3.81 5.89A39 39 0 0 1 2.3 10.4a9.9 9.9 0 0 1 4.99-7.18zM2.11 12.07v-.27a40 40 0 0 0 9.73-1.17c.23.44.44.89.64 1.34l-.45.13a16.1 16.1 0 0 0-8.71 6.37 9.89 9.89 0 0 1-1.21-6.4zm3.04 8a13.9 13.9 0 0 1 7.88-6.25 40.8 40.8 0 0 1 2.23 7.88 9.9 9.9 0 0 1-10.11-1.63zm12.13.61a41.9 41.9 0 0 0-2.1-7.28c3.21-.51 6.01.33 6.4.45a9.9 9.9 0 0 1-4.3 6.83z" />
    </svg>
  );
}
function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z"/>
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/mouadev", Icon: LinkedinIcon },
  { label: "X", href: "https://x.com/mouadev", Icon: XIcon },
  { label: "GitHub", href: "https://github.com/mouadev", Icon: GithubIcon },
  { label: "Instagram", href: "https://instagram.com/mouadev", Icon: InstagramIcon },
  { label: "Dribbble", href: "https://dribbble.com/mouadev", Icon: DribbbleIcon },
];

const LEARN_LINKS = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Engagement", href: "#engagement" },
  { label: "Stack", href: "#stack" },
  { label: "FAQ", href: "#faq" },
];

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services", badge: "NEW" as const },
  { label: "Work", href: "#work" },
  { label: "Testimonials", href: "#testimonial" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative mt-16 rounded-t-[40px] bg-brand-ink-900 text-brand-cream-100 overflow-hidden"
    >
      <div className="absolute left-4 top-6 z-20 hidden md:flex flex-col gap-2">
        {SOCIAL_LINKS.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange-500 text-brand-ink-900 hover:scale-110 transition-transform"
          >
            <Icon />
          </a>
        ))}
      </div>

      <div className="absolute right-4 top-4 lg:right-8 lg:top-6 z-20">
        <Link
          href="#top"
          className="group inline-flex items-center gap-2 rounded-full bg-brand-orange-500 px-4 py-2 text-sm font-medium text-brand-ink-900 hover:bg-brand-orange-600 transition-colors"
        >
          Back to top
          <ArrowUp
            size={16}
            className="transition-transform duration-500 group-hover:-translate-y-1"
          />
        </Link>
      </div>

      <div className="mx-auto max-w-[120rem] px-6 md:pl-20 md:pr-8 pt-24 pb-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05] tracking-tight">
              Like what<br />you see?
            </h2>
            <div className="mt-8">
              <PillButton href="#contact" size="lg">
                Start a project
              </PillButton>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-brand-cream-100/70">
              <div className="flex items-center gap-1">
                <span className="font-mono text-base text-brand-cream-100">5.0</span>
                <span className="text-xs">from clients worldwide</span>
              </div>
              <span className="text-brand-orange-500" aria-label="5 star rating">
                ★★★★★
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-brand-cream-100/50">
              Learn
            </p>
            <ul className="space-y-2.5">
              {LEARN_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="link-wipe text-base text-brand-cream-100/90"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-brand-cream-100/50">
              Explore
            </p>
            <ul className="space-y-2.5">
              {EXPLORE_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center gap-2 text-base text-brand-cream-100/90"
                  >
                    <span className="link-wipe">{l.label}</span>
                    {l.badge && (
                      <span className="inline-flex items-center rounded-full bg-brand-orange-500 px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-brand-ink-900">
                        {l.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-brand-cream-100/50">
              Get in touch
            </p>
            <ul className="space-y-4 text-base">
              <li>
                <a
                  href="mailto:bakhchanemouad@gmail.com"
                  className="inline-flex items-center gap-3 text-brand-cream-100/90 hover:text-brand-orange-500 transition-colors break-all"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15">
                    <Mail size={14} />
                  </span>
                  bakhchanemouad@gmail.com
                </a>
              </li>
              <li>
                <div className="inline-flex items-center gap-3 text-brand-cream-100/90">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15">
                    <Phone size={14} />
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <a
                      href="tel:+212611714711"
                      className="hover:text-brand-orange-500 transition-colors"
                    >
                      +212 611 714 711
                    </a>
                    <a
                      href="https://wa.me/212611714711"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="inline-flex items-center gap-1 rounded-full bg-brand-orange-500/15 px-2 py-0.5 text-xs font-mono text-brand-orange-500 hover:bg-brand-orange-500 hover:text-brand-ink-900 transition-colors"
                    >
                      <WhatsAppIcon size={11} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </li>
              <li>
                <p className="inline-flex items-start gap-3 text-brand-cream-100/90">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15">
                    <MapPin size={14} />
                  </span>
                  <span>
                    Immeuble Omniprise,<br />
                    Av. Al Alaouiyine<br />
                    Rabat, Morocco
                  </span>
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <h3 className="font-semibold leading-[0.9] tracking-tighter text-[clamp(2.25rem,9vw,8.5rem)]">
            <span>Building since </span>
            <span className="text-brand-orange-500">{"{"}2019{"}"}</span>
          </h3>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Logo className="text-base" tone="light" />
            <span className="font-mono text-xs text-brand-cream-100/50">
              © {new Date().getFullYear()} MouaDev. All rights reserved.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-brand-cream-100/50">
            <span>Independent web practice</span>
            <span aria-hidden>|</span>
            <Link href="#privacy" className="hover:text-brand-orange-500 transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden>|</span>
            <Link href="#terms" className="hover:text-brand-orange-500 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
