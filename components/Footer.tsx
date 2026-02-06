import React from 'react';
import { Facebook, Instagram, Phone, MapPin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050508] pt-20 md:pt-24 pb-32 md:pb-16 px-6 md:px-12 border-t border-brandCyan/20">
      <div className="max-w-7xl mx-auto">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 mb-16">
          {/* Brand column */}
          <div className="text-center md:text-left">
            <a href="#/" className="font-body font-semibold text-4xl mb-6 block tracking-tight">
              <span className="text-brandCyan">Corp</span>
              <span className="text-white">Auto</span>
            </a>
            <p className="text-zinc-600 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              North Georgia's trusted source for premium pre-owned vehicles since 2009.
            </p>
          </div>

          {/* Quick links */}
          <div className="text-center">
            <p className="text-white/20 text-[9px] uppercase tracking-[0.4em] font-bold mb-6">Quick Links</p>
            <div className="flex flex-col gap-4">
              <a href="#inventory" className="text-zinc-500 hover:text-brandCyan transition-colors text-sm">Inventory</a>
              <a href="#about" className="text-zinc-500 hover:text-brandCyan transition-colors text-sm">About</a>
              <a href="#financing" className="text-zinc-500 hover:text-brandCyan transition-colors text-sm">Financing</a>
              <a href="#contact" className="text-zinc-500 hover:text-brandCyan transition-colors text-sm">Contact</a>
            </div>
          </div>

          {/* Contact info */}
          <div className="text-center md:text-right">
            <p className="text-white/20 text-[9px] uppercase tracking-[0.4em] font-bold mb-6">Get In Touch</p>
            <div className="flex flex-col gap-4 items-center md:items-end">
              <a href="tel:7068650040" className="flex items-center gap-3 text-zinc-500 hover:text-brandCyan transition-colors text-sm">
                <Phone size={14} />
                <span>(706) 865-0040</span>
              </a>
              <a href="mailto:Corpautos@gmail.com" className="flex items-center gap-3 text-zinc-500 hover:text-brandCyan transition-colors text-sm">
                <Mail size={14} />
                <span>Corpautos@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-zinc-500 text-sm">
                <MapPin size={14} />
                <span>2915 Hwy 129 S, Cleveland, GA</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex justify-center md:justify-end space-x-6 mt-8">
              <a href="https://facebook.com" className="text-zinc-600 hover:text-brandCyan transition-colors"><Facebook size={18} /></a>
              <a href="https://instagram.com" className="text-zinc-600 hover:text-brandCyan transition-colors"><Instagram size={18} /></a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-zinc-700 text-[10px] uppercase tracking-[0.3em]">
            &copy; 2025 CorpAuto. All rights reserved.
          </div>
          <a
            href="#/admin"
            className="text-zinc-800 text-[8px] opacity-30 hover:opacity-100 transition-opacity uppercase tracking-[0.2em] font-bold"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
};
