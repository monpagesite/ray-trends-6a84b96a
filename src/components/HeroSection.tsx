import React from 'react';
import { Apple, Smartphone, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Subtle radial gradient overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(255,59,92,0.08), transparent 60%)'
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center min-h-[calc(100vh-10rem)]">
          
          {/* Left content - 60% on desktop */}
          <div className="lg:col-span-3 space-y-8 animate-fade-in-up">
            {/* Overline badge */}
            <div className="inline-block">
              <span 
                className="inline-flex items-center px-3 py-1.5 rounded-full text-xs uppercase tracking-wide font-semibold"
                style={{
                  background: 'rgba(255,59,92,0.12)',
                  color: '#FF3B5C'
                }}
              >
                {hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05]">
              <span className="text-text">{hero.headline.main}</span>
              <br />
              <span 
                className="bg-gradient-to-r from-accent to-[#FF6B88] bg-clip-text text-transparent"
              >
                {hero.headline.gradient}
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed">
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent text-white rounded-full font-semibold hover:bg-[#E6345A] transition-all duration-250 hover:scale-[1.03]">
                <Apple size={20} />
                {hero.cta.primary}
              </button>
              <button className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-[1.5px] border-white/20 text-text rounded-full font-semibold hover:border-white/40 transition-all duration-250">
                <Smartphone size={20} />
                {hero.cta.secondary}
              </button>
            </div>

            {/* Trust indicator */}
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#FF3B5C" stroke="#FF3B5C" />
                ))}
              </div>
              <span>{hero.trustIndicator}</span>
            </div>
          </div>

          {/* Right visual - 40% on desktop */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end animate-slide-in-right">
            <div 
              className="relative w-full max-w-[280px] md:max-w-[320px]"
              style={{
                aspectRatio: '9 / 19.5'
              }}
            >
              {/* Phone mockup */}
              <div 
                className="w-full h-full rounded-[3rem] border-[8px] border-primary shadow-2xl overflow-hidden"
                style={{
                  background: '#1A1A1A',
                  boxShadow: '0 25px 50px -12px rgba(255,59,92,0.2)'
                }}
              >
                {/* Mock app interface */}
                <div className="w-full h-full bg-gradient-to-b from-surface to-secondary p-4">
                  {/* Status bar */}
                  <div className="h-6 flex items-center justify-between px-2 mb-4">
                    <span className="text-xs text-text-muted">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-3 bg-text-muted/30 rounded-sm"></div>
                      <div className="w-4 h-3 bg-text-muted/30 rounded-sm"></div>
                    </div>
                  </div>
                  
                  {/* Mock product grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {[1,2,3,4].map((item) => (
                      <div key={item} className="aspect-square bg-primary rounded-xl overflow-hidden">
                        <div className="w-full h-3/4 bg-gradient-to-br from-accent/20 to-transparent"></div>
                        <div className="p-2">
                          <div className="h-2 bg-text-muted/20 rounded mb-1"></div>
                          <div className="h-2 bg-text-muted/10 rounded w-2/3"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
