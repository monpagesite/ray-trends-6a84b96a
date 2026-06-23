import React, { useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const SocialProofSection: React.FC = () => {
  const { socialProof } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('[data-reveal]');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('revealed');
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
    <section ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-accent font-semibold mb-3">
            {socialProof.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-text max-w-3xl mx-auto">
            {socialProof.heading}
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
          {socialProof.stats.map((stat, index) => (
            <div
              key={index}
              data-reveal
              className="text-center p-8 bg-surface rounded-2xl border border-white/[0.08] opacity-0 translate-y-8"
            >
              <div className="text-5xl md:text-6xl font-bold text-accent mb-2">
                {stat.number}
              </div>
              <div className="text-base text-text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialProof.testimonials.map((testimonial, index) => (
            <div
              key={index}
              data-reveal
              className="relative p-8 bg-secondary rounded-2xl border border-white/[0.08] hover:border-accent/20 transition-all duration-300 opacity-0 translate-y-8"
            >
              <Quote className="text-accent/30 mb-4" size={32} />
              
              <p className="text-base text-text-muted leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent font-semibold text-lg">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-text font-semibold">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-text-muted">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
