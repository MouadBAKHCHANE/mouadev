import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { SvgFilters } from "@/components/ui/SvgFilters";

function Placeholder({
  id,
  title,
  subtitle,
}: {
  id: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section
      id={id}
      className="min-h-[40vh] flex flex-col items-center justify-center border-b border-[var(--color-border)] py-24 px-4 text-center"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-orange-500 mb-4">
        {`{ ${id} }`}
      </p>
      <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">{title}</h2>
      {subtitle && (
        <p className="mt-4 max-w-xl text-base lg:text-lg text-[var(--color-muted)]">
          {subtitle}
        </p>
      )}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SvgFilters />
      <Header />
      <main className="flex-1 pt-16 lg:pt-20">
        <Placeholder
          id="hero"
          title="I architect, code, and ship web engines that compound your ROI."
          subtitle="MouaDev is an independent premium web practice. Data Science precision meets Full-Stack engineering — Next.js, Supabase, AI."
        />
        <Placeholder id="stats" title="Stats bar — M2" />
        <Placeholder id="clients" title="Client logos — M2" />
        <Placeholder id="services" title="Services grid — M2" />
        <Placeholder id="stack" title="Tech stack grid — M2" />
        <Placeholder id="process" title="Process timeline — M3" />
        <Placeholder id="work" title="Case studies (9 projects) — M2" />
        <Placeholder id="testimonial" title="Feature quote — M3" />
        <Placeholder id="marquee" title="Work-together marquee — M3" />
        <Placeholder id="engagement" title="Engagement models — M2" />
        <Placeholder id="blog" title="Blog carousel — M2" />
        <Placeholder id="ai" title="AI about us — M3" />
        <Placeholder id="faq" title="FAQ accordion — M2" />
      </main>
      <Footer />
      <StickyContact />
    </>
  );
}
