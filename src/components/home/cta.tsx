import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { FadeUp } from '@/components/motion/fade-up';

export function CTA() {
  return (
    <section className="relative bg-brand-blue overflow-hidden">
      <svg
        viewBox="0 0 1440 80"
        className="absolute top-0 inset-x-0 w-full h-10 text-brand-blue"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 40C240 8 480 8 720 40C960 72 1200 72 1440 40V0H0V40Z" fill="currentColor" />
      </svg>

      <div className="container-narrow py-24 sm:py-28 text-center relative z-10">
        <FadeUp>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight">
            Looking for a Partner Across the Value Chain?
          </h2>
          <p className="mt-5 text-white/80 max-w-xl mx-auto leading-relaxed">
            Speak to our team about exploration, gas development, trading, or infrastructure opportunities.
          </p>
          <div className="mt-10">
            <Button asChild variant="accent" size="lg">
              <Link href="/contact">
                {/* ✅ CHANGED: Updated CTA button text per MoM */}
                Speak to Our Team About Our Services
              </Link>
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}