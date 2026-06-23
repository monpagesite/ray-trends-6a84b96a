import React from 'react';
import { MessageCircle, Instagram, Twitter, Facebook, Mail } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const { footer } = siteContent;

  return (
    <footer className="bg-primary border-t border-white/[0.08] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-text mb-3">Ray Trends</h3>
            <p className="text-base text-text-muted mb-6">
              {footer.tagline}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <a 
                href={`https://wa.me/${footer.contact.whatsapp.replace(/\D/g, '')}`}
                className="flex items-center gap-3 text-text-muted hover:text-accent transition-colors duration-200"
              >
                <MessageCircle size={18} />
                <span>{footer.contact.whatsapp}</span>
              </a>
              <a 
                href={`mailto:${footer.contact.email}`}
                className="flex items-center gap-3 text-text-muted hover:text-accent transition-colors duration-200"
              >
                <Mail size={18} />
                <span>{footer.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4">
              <a 
                href={footer.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-surface border border-white/[0.08] flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href={footer.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-surface border border-white/[0.08] flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 transition-all duration-200"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a 
                href={footer.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-surface border border-white/[0.08] flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/[0.08]">
          <p className="text-sm text-text-muted text-center">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
