import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Paintings', path: '/paintings' },
    { name: 'Sold', path: '/sold' },
    { name: 'Testimonials', path: '/#testimonials' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => location.pathname === path;

  const handleTestimonialsClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('testimonials');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    } else {
      const el = document.getElementById('testimonials');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHomeClick = () => {
  if (location.pathname === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    navigate('/');
  }
};

  return (
    <header className="bg-background/90 backdrop-blur-md border-b border-border sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <Link to="/" className="heading-serif text-2xl md:text-3xl text-foreground tracking-widest uppercase">
            A Canvas in Time
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              if (link.name === 'Home') {
  return (
    <button
      key="home"
      onClick={handleHomeClick}
      className="text-sm tracking-widest uppercase transition-all duration-500 relative group text-muted-foreground hover:text-foreground"
    >
      {link.name}
      <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-primary transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100"></span>
    </button>
  );
}
              if (link.name === 'Testimonials') {
                return (
                  <button
                    key="testimonials"
                    onClick={handleTestimonialsClick}
                    className="text-sm tracking-widest uppercase transition-all duration-500 relative group text-muted-foreground hover:text-foreground"
                  >
                    {link.name}
                    <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-primary transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100"></span>
                  </button>
                );
              }

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm tracking-widest uppercase transition-all duration-500 relative group ${
                    isActive(link.path)
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-2 left-0 w-full h-[1px] bg-primary transition-transform duration-500 origin-left ${
                      isActive(link.path)
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  ></span>
                </Link>
              );
            })}
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-foreground hover:bg-secondary hover:text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {mobileMenuOpen && (
  <nav className="md:hidden py-6 border-t border-border bg-background">
    {navLinks.map((link) => {

      if (link.name === 'Home') {
        return (
          <button
            key="home-mobile"
            onClick={() => {
              setMobileMenuOpen(false);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                navigate('/');
              }
            }}
            className="block w-full py-4 text-center text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground hover:bg-secondary"
          >
            {link.name}
          </button>
        );
      }

      if (link.name === 'Testimonials') {
        return (
          <button
            key="testimonials-mobile"
            onClick={() => {
              setMobileMenuOpen(false);

              if (location.pathname !== '/') {
                navigate('/');
                setTimeout(() => {
                  const el = document.getElementById('testimonials');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 500);
              } else {
                const el = document.getElementById('testimonials');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="block w-full py-4 text-center text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground hover:bg-secondary"
          >
            {link.name}
          </button>
        );
      }

      return (
        <Link
          key={link.path}
          to={link.path}
          onClick={() => setMobileMenuOpen(false)}
          className={`block py-4 text-center text-sm tracking-widest uppercase transition-all duration-300 ${
            isActive(link.path)
              ? 'text-primary bg-primary/5'
              : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
          }`}
        >
          {link.name}
        </Link>
      );
    })}
  </nav>
)}
      </div>
    </header>
  );
};

export default Header;