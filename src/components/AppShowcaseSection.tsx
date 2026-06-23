import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const AppShowcaseSection: React.FC = () => {
  const { appShowcase } = siteContent;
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
              }, index * 150);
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left content - 50% */}
          <div className="space-y-8" data-reveal>
            <div>
              <p className="text-sm uppercase tracking-widest text-accent font-semibold mb-3">
                {appShowcase.overline}
              </p>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-text mb-6">
                {appShowcase.heading}
              </h2>
              <p className="text-lg text-text-muted leading-relaxed">
                {appShowcase.description}
              </p>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              {appShowcase.features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                    <Check size={14} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-text mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-base text-text-muted">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual - Phone mockups */}
          <div className="relative flex justify-center lg:justify-end" data-reveal>
            <div className="relative w-full max-w-[500px]">
              {/* Main phone mockup */}
              <div 
                className="relative z-10 w-[70%] ml-auto"
                style={{ aspectRatio: '9 / 19.5' }}
              >
                <div 
                  className="w-full h-full rounded-[3rem] border-[8px] border-primary shadow-2xl overflow-hidden"
                  style={{
                    background: '#1A1A1A',
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
                  }}
                >
                  {/* Mock chat interface */}
                  <div className="w-full h-full bg-gradient-to-b from-surface to-secondary p-4">
                    {/* Header */}
                    <div className="h-14 bg-primary/50 rounded-2xl mb-4 flex items-center px-4">
                      <div className="w-8 h-8 rounded-full bg-accent/30"></div>
                      <div className="ml-3 flex-1">
                        <div className="h-3 bg-text-muted/20 rounded w-24 mb-1"></div>
                        <div className="h-2 bg-text-muted/10 rounded w-16"></div>
                      </div>
                    </div>
                    
                    {/* Messages */}
                    <div className="space-y-3">
                      <div className="flex justify-end">
                        <div className="bg-accent rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                          <div className="h-2 bg-white/40 rounded w-32"></div>
                        </div>
                      </div>
                      <div className="flex">
                        <div className="bg-primary rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]">
                          <div className="h-2 bg-text-muted/30 rounded w-40 mb-2"></div>
                          <div className="h-2 bg-text-muted/20 rounded w-24"></div>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <div className="bg-accent rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                          <div className="h-2 bg-white/40 rounded w-20"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary phone mockup (partial, behind) */}
              <div 
                className="absolute top-12 left-0 w-[60%] z-0 opacity-60"
                style={{ aspectRatio: '9 / 19.5' }}
              >
                <div 
                  className="w-full h-full rounded-[3rem] border-[6px] border-primary shadow-xl overflow-hidden"
                  style={{
                    background: '#1A1A1A',
                  }}
                >
                  <div className="w-full h-full bg-gradient-to-b from-primary to-surface"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcaseSection;
