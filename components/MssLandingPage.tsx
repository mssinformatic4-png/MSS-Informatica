'use client';

import { MotionConfig } from 'motion/react';
import SiteHeader from './SiteHeader';
import HeroSection from './HeroSection';
import AudienceSection from './AudienceSection';
import SolutionsSection from './SolutionsSection';
import SiteFooter from './SiteFooter';

export default function MssLandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <SiteHeader />

        <main id="inicio" className="flex-1">
          <HeroSection />
          <AudienceSection />
          <SolutionsSection />
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
