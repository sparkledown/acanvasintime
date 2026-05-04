import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleWhatsApp = () => {
    const message = 'Hi, I would like to know more about your artwork.';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919686858858?text=${encodedMessage}`, '_blank');
  };

  return (
    <footer className="bg-card text-foreground border-t border-border mt-24 relative overflow-hidden">
      <div className="noise-overlay"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
          <div>
            <h3 className="heading-serif text-3xl mb-6 text-foreground tracking-widest uppercase">A Canvas in Time</h3>
            <p className="text-sm leading-loose max-w-md text-muted-foreground">
              Timeless art, contemporary vision. Each piece tells a story, capturing moments that transcend time through elegant strokes and profound emotion.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-8">
            <div className="flex gap-6">
              <Button
                variant="outline"
                size="icon"
                onClick={() => window.open('https://instagram.com/acanvasintimeart', '_blank')}
                className="border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-500 rounded-none w-12 h-12"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleWhatsApp}
                className="border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-500 rounded-none w-12 h-12"
              >
                <MessageCircle className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex gap-8 text-sm tracking-widest uppercase">
              <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                About
              </Link>
              <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="gold-divider mb-8 opacity-50"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest uppercase text-muted-foreground">
          <p>© {currentYear} Princy V Thomas. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-primary cursor-pointer transition-colors duration-300">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors duration-300">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;