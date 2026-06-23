import React, { useEffect, useRef } from 'react';
import { TrendingUp, MessageCircle, Package, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  MessageCircle,
  Package
};

const HowItWorksSection: React.FC = () => {
  const { howItWorks } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-reveal]');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('revealed');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-accent font-semibold mb-3">
            {howItWorks.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-text max-w-3xl mx-auto">
            {howItWorks.heading}
          </h2>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {howItWorks.steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            
            return (
              <div
                key={index}
                data-reveal
                className="relative p-8 bg-surface rounded-2xl border border-white/[0.08] hover:border-accent/30 transition-all duration-300 opacity-0 translate-y-8"
                style={{
                  transitionProperty: 'opacity, transform, border-color',
                }}
              >
                {/* Large decorative number in background */}
                <span 
                  className="absolute top-4 right-4 text-6xl font-bold pointer-events-none"
                  style={{ color: 'rgba(255,255,255,0.05)' }}
                >
                  {step.number}
                </span>

                {/* Icon */}
                <div className="mb-6 relative z-10">
                  <Icon size={40} className="text-accent" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-semibold text-text mb-3 relative z-10">
                  {step.title}
                </h3>
                <p className="text-base text-text-muted leading-relaxed relative z-10">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
