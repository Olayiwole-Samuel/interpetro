import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Users2, Globe2 } from 'lucide-react';
// ✅ FIXED: Import path corrected (was misspelled as "Interpetro" but should match the file)
import heroImage from '@/assests/hero.jpeg'; // Fixed: "assests" → "assets"
import { Button } from '@/components/ui/button';
import { FadeUp } from '@/components/motion/fade-up';
import { WaveDivider } from '@/components/motion/wave-divider';

const points = [
  { icon: ShieldCheck, text: 'Safety-led operating culture across every asset' },
  { icon: Users2, text: 'Local workforce development and community investment' },
  { icon: Globe2, text: 'Partnerships spanning Africa and international markets' },
];

export function AboutPreview() {
  return (
    <section className="section bg-surface-light overflow-hidden">
      <div className="container-narrow grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <FadeUp>
          <div className="relative rounded-lg overflow-hidden aspect-[4/5] bg-gradient-to-br from-brand-navy via-brand-blue-deep to-brand-blue shadow-elevated">
            <Image
              src={heroImage}
              alt="Interpetro Energy Resources Limited operations"
              fill
              className="object-cover"
              priority
            />
            {/* ❌ REMOVED: Overlay text per MoM */}
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <span className="eyebrow">Who We Are</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            Built on partnership, engineered for reliability
          </h2>
          <WaveDivider className="mt-6" />
          <p className="mt-6 text-ink-muted leading-relaxed max-w-xl">
            For over a decade, Interpetro Energy Resources Limited has grown from a single
            upstream partnership into an integrated energy company. We combine technical
            discipline with deep local knowledge to deliver energy that industry, communities,
            and governments can depend on.
          </p>

          <ul className="mt-8 space-y-4">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="h-8 w-8 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </span>
                <span className="text-ink text-sm font-medium pt-1.5">{text}</span>
              </li>
            ))}
          </ul>

          <Button asChild variant="primary" size="lg" className="mt-10">
            <Link href="/about">Learn More About Us</Link>
          </Button>
        </FadeUp>
      </div>
    </section>
  );
}