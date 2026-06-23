import React, { useEffect, useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const FeaturedProductsSection: React.FC = () => {
  const { featuredProducts } = siteContent;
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
    <section ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-12">
          <p className="text-sm uppercase tracking-widest text-accent font-semibold mb-2">
            {featuredProducts.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text">
            {featuredProducts.heading}
          </h2>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.products.map((product, index) => (
            <div
              key={product.id}
              data-reveal
              className="group bg-secondary rounded-2xl overflow-hidden border border-white/[0.06] hover:border-accent/30 hover:scale-[1.02] transition-all duration-250 cursor-pointer opacity-0 translate-y-8"
            >
              {/* Image container */}
              <div className="relative aspect-square bg-surface overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content area */}
              <div className="p-5">
                {/* Category tag */}
                <span 
                  className="inline-block px-2.5 py-1 rounded-full text-xs uppercase tracking-wide mb-3"
                  style={{
                    background: 'rgba(255,59,92,0.1)',
                    color: '#FF3B5C'
                  }}
                >
                  {product.category}
                </span>

                {/* Product name */}
                <h3 className="text-xl font-semibold text-text mb-2 line-clamp-2">
                  {product.name}
                </h3>

                {/* Price and CTA */}
                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-bold text-text">
                    {product.price}
                  </span>
                  <button className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-semibold rounded-full hover:bg-[#E6345A] transition-colors duration-200">
                    <MessageCircle size={16} />
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductsSection;
