
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Inventory', href: '#inventory' },
    { name: 'About', href: '#about' },
    { name: 'Financing', href: '#financing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
        isScrolled 
          ? 'bg-brandDark/90 backdrop-blur-xl py-4 shadow-2xl border-b border-white/5' 
          : 'bg-transparent py-6 md:py-10'
      }`}>
        <div className="max-w-7xl mx-auto px-5 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#/" className="font-body font-semibold text-2xl lg:text-3xl tracking-tight relative z-[70]">
            <span className="text-brandCyan">Corp</span>
            <span className="text-white">Auto</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/70 hover:text-brandCyan font-medium transition-all uppercase text-[10px] tracking-widest hover:tracking-[0.2em]"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:7068650040"
              className="flex items-center space-x-2 bg-brandCyan hover:brightness-110 active:scale-95 text-white px-6 py-3 rounded-sm font-bold transition-all text-xs uppercase tracking-widest shadow-lg shadow-brandCyan/20"
            >
              <Phone size={14} className="fill-current" />
              <span>(706) 865-0040</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white relative z-[70] p-2 rounded-full active:bg-white/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <div className={`fixed inset-0 bg-brandDark/98 backdrop-blur-2xl transition-all duration-500 z-[55] ${
        isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col h-full justify-center items-center space-y-12 px-10">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-2xl text-white hover:text-brandCyan uppercase tracking-[0.3em] font-bold transition-all transform ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className={`pt-10 border-t border-white/10 w-full max-w-[280px] text-center transition-all duration-500 transform ${
            isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`} style={{ transitionDelay: '350ms' }}>
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-8 leading-relaxed">
              2915 Hwy 129 S.<br/>Cleveland, GA 30528
            </p>
            <a
              href="tel:7068650040"
              className="flex items-center justify-center space-x-4 bg-brandCyan text-white px-8 py-5 rounded-sm font-bold text-base uppercase tracking-widest shadow-2xl active:scale-95 transition-transform"
              onClick={() => setIsMenuOpen(false)}
            >
              <Phone size={20} />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
