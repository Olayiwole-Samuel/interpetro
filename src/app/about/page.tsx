import type { Metadata } from 'next';
import { Target, Eye } from 'lucide-react';

import { PageHero } from '@/components/layout/page-hero';
import { FadeUp } from '@/components/motion/fade-up';
import { RevealGroup } from '@/components/motion/reveal-group';
import { WaveDivider } from '@/components/motion/wave-divider';
import { Card } from '@/components/ui/card';
import { values, timeline } from '@/lib/site-data';
import { leadership } from '@/lib/leadership-data';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "Learn about Interpetro Energy Resources Limited's mission, vision, core values, leadership, and growth across the global energy sector.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Interpetro"
        title="A Partner Built for the Long Term"
        description="From a single upstream partnership to an integrated energy company our story is one of discipline, safety, and steady growth."
      />

      {/* Overview */}
      <section className="section bg-white">
        <div className="container-narrow grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <FadeUp>
            <span className="eyebrow">Company Overview</span>
            <h2 className="mt-4 text-3xl sm:text-4xl text-ink leading-tight">
              Reliable energy, delivered with discipline
            </h2>
            <WaveDivider className="mt-6" />
            <p className="mt-6 text-ink-muted leading-relaxed">
              Interpetro Energy Resources Limited operates across the energy value chain -
              from exploration and production through gas development to energy trading. We
              work alongside government, joint-venture partners, and host communities to
              develop energy resources responsibly and reliably.
            </p>
            <p className="mt-4 text-ink-muted leading-relaxed">
              Our approach is deliberately long-term: we build infrastructure and
              relationships designed to outlast any single project cycle, backed by rigorous
              safety and environmental standards.
            </p>
            {/* ✅ FIXED: Escaped apostrophe with &apos; */}
            <p className="mt-4 text-ink-muted leading-relaxed">
              Inter Petro is a dynamic petroleum and energy solutions company dedicated to
              providing reliable, efficient, and customer-focused solutions across the
              energy value chain.
            </p>
            <p className="mt-4 text-ink-muted leading-relaxed">
              We leverage industry knowledge, operational expertise, strategic partnerships,
              and a commitment to excellence to deliver solutions that support our clients&apos;
              business and operational objectives.
            </p>
            <p className="mt-4 text-ink-muted leading-relaxed">
              With a strong focus on integrity, professionalism, reliability, and customer
              satisfaction, we aim to build lasting relationships and establish Inter Petrol
              as a trusted partner within the energy industry.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="relative rounded-lg overflow-hidden aspect-[4/3] bg-gradient-to-br from-brand-navy-deep to-brand-blue-deep shadow-elevated flex items-center justify-center">
              <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full opacity-50" aria-hidden="true">
                <g stroke="#9BD600" strokeWidth="1.5" fill="none" opacity="0.6">
                  <path d="M0 220 C 80 200, 160 240, 240 210 C 300 190, 350 220, 400 200" />
                  <path d="M0 250 C 80 235, 160 265, 240 245 C 300 230, 350 250, 400 235" opacity="0.4" />
                </g>
                <g fill="#FFFFFF" opacity="0.85">
                  <rect x="80" y="120" width="10" height="100" />
                  <rect x="110" y="90" width="10" height="130" />
                  <rect x="140" y="140" width="10" height="80" />
                  <rect x="260" y="100" width="12" height="120" />
                  <rect x="290" y="70" width="12" height="150" />
                </g>
              </svg>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-surface-light">
        <div className="container-narrow grid md:grid-cols-2 gap-6 lg:gap-8">
          <RevealGroup className="contents">
            <Card data-reveal className="p-10">
              <div className="h-12 w-12 rounded-md bg-brand-blue/10 flex items-center justify-center mb-6">
                <Target className="h-6 w-6 text-brand-blue" />
              </div>
              <h3 className="text-2xl font-bold text-ink mb-3">Our Mission</h3>
              {/* ✅ FIXED: Escaped apostrophe with &apos; */}
              <p className="text-ink-muted leading-relaxed">
                To provide innovative, dependable, and sustainable petroleum solutions that
                meet our clients&apos; needs and drive excellence.
              </p>
            </Card>
            <Card data-reveal className="p-10">
              <div className="h-12 w-12 rounded-md bg-brand-green/15 flex items-center justify-center mb-6">
                <Eye className="h-6 w-6 text-brand-green-deep" />
              </div>
              <h3 className="text-2xl font-bold text-ink mb-3">Our Vision</h3>
              <p className="text-ink-muted leading-relaxed">
                To build a respected and sustainable energy business setting standards for
                excellence, reliability, and innovation.
              </p>
            </Card>
          </RevealGroup>
        </div>
      </section>

      {/* Core Values */}
      <section className="section bg-white">
        <div className="container-narrow">
          <FadeUp className="max-w-xl mx-auto text-center">
            <span className="eyebrow">What Guides Us</span>
            <h2 className="mt-4 text-3xl sm:text-4xl text-ink">Core Values</h2>
            <WaveDivider className="mt-6 mx-auto" />
          </FadeUp>

          <RevealGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {values.map((value) => (
              <div
                key={value.title}
                data-reveal
                className="rounded-lg border border-border p-7 hover:border-brand-blue/30 hover:shadow-card transition-all duration-300 ease-power3"
              >
                <span className="text-brand-green font-bold text-sm">0{values.indexOf(value) + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{value.description}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>




    </>
  );
}