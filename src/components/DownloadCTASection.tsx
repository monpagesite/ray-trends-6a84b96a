import React, { useEffect, useRef } from 'react';
import { Apple, Smartphone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const DownloadCTASection: React.FC = () => {
  const { downloadCTA } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('[data-reveal]');
            elements.forEach((el) => {
              el.classList.add('revealed');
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
    <section ref={sectionRef} className="py-20 md:py-32 bg-primary relative overflow-hidden">
      {/* Background gradient accent */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(255,59,92,0.1), transparent 70%)'
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
        <div data-reveal className="opacity-0 translate-y-8">
          <p className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">
            {downloadCTA.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-text mb-6">
            {downloadCTA.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted mb-12 max-w-2xl mx-auto">
            {downloadCTA.subtext}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent text-white rounded-full font-semibold hover:bg-[#E6345A] transition-all duration-250 hover:scale-[1.03]">
              <Apple size={20} />
              {downloadCTA.cta.ios}
            </button>
            <button className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-[1.5px] border-white/20 text-text rounded-full font-semibold hover:border-white/40 transition-all duration-250">
              <Smartphone size={20} />
              {downloadCTA.cta.android}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadCTASection;
