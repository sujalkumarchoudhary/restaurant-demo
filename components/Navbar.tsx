
import * as React from 'react';
import { useState, useEffect, useRef, useCallback } from 'react';

interface NavbarProps {
  onBookClick: () => void;
  onMenuClick: () => void;
  onLogoClick: () => void;
  currentView: 'home' | 'menu';
}

const Navbar: React.FC<NavbarProps> = ({ onBookClick, onMenuClick, onLogoClick, currentView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLAnchorElement>(null);
  const lastFocusableRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Focus trap for mobile menu
  useEffect(() => {
    if (mobileMenuOpen && firstFocusableRef.current) {
      firstFocusableRef.current.focus();
    }
  }, [mobileMenuOpen]);

  const handleMobileKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setMobileMenuOpen(false);
      return;
    }
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusableRef.current) {
          e.preventDefault();
          lastFocusableRef.current?.focus();
        }
      } else {
        if (document.activeElement === lastFocusableRef.current) {
          e.preventDefault();
          firstFocusableRef.current?.focus();
        }
      }
    }
  }, []);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href === '#menu') {
      onMenuClick();
      return;
    }

    if (currentView !== 'home') {
      onLogoClick();
      setTimeout(() => {
        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  const isSolid = scrolled || mobileMenuOpen;

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Our Story', href: '#story' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${isSolid ? 'bg-white shadow-md h-16' : 'bg-transparent h-20'
        } border-b ${isSolid ? 'border-neutral-soft' : 'border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-full flex items-center justify-between">
          {/* Logo — now an accessible <a> tag */}
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); onLogoClick(); }}
            className="flex items-center gap-2 sm:gap-3 group"
            aria-label="The Rose Bistro — Go to homepage"
          >
            <div className="size-8 sm:size-9 bg-primary flex items-center justify-center rounded-lg text-white transition-transform group-hover:scale-110">
              <span className="material-symbols-outlined text-xl sm:text-2xl">restaurant</span>
            </div>
            <h2 className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${isSolid ? 'text-text-main' : 'text-white'}`}>
              The Rose Bistro
            </h2>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className={`text-sm font-medium transition-colors ${isSolid ? 'text-text-main hover:text-primary' : 'text-white/90 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onBookClick}
              className="hidden sm:block bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-md active:scale-95 whitespace-nowrap"
            >
              Book a Table
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={toggleMobileMenu}
              className={`p-2 rounded-lg transition-colors md:hidden ${isSolid ? 'text-text-main hover:bg-neutral-soft' : 'text-white hover:bg-white/10'}`}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer — with focus trap */}
      <div
        id="mobile-nav-drawer"
        ref={mobileMenuRef}
        className={`fixed inset-0 z-40 bg-white transition-transform duration-300 ease-in-out md:hidden ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        onKeyDown={handleMobileKeyDown}
      >
        <div className="pt-24 px-6 space-y-6">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              ref={index === 0 ? firstFocusableRef : undefined}
              onClick={(e) => handleNavLinkClick(e, link.href)}
              className="block text-2xl font-black text-text-main hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-6 border-t border-neutral-soft">
            <button
              ref={lastFocusableRef}
              onClick={() => { setMobileMenuOpen(false); onBookClick(); }}
              className="w-full bg-primary text-white py-4 rounded-xl text-lg font-bold shadow-lg active:scale-95"
            >
              Book a Table
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
