import React from 'react';
import { MapPin, Phone, Mail, ArrowRight, CreditCard, CheckCircle } from 'lucide-react';
import { Divider } from './Divider';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-brandWhite py-24 md:py-32 px-5 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 mb-24">

          {/* Contact Form */}
          <div className="fade-in">
            <h2 className="text-brandDark font-display text-4xl sm:text-5xl md:text-7xl uppercase tracking-tighter mb-8 md:mb-10 leading-none">
              Contact <span className="text-brandCyan">Us</span>
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full bg-zinc-50 border border-zinc-200 p-5 rounded-sm focus:border-brandCyan focus:ring-1 focus:ring-brandCyan outline-none transition-all placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest font-bold text-xs"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-zinc-50 border border-zinc-200 p-5 rounded-sm focus:border-brandCyan focus:ring-1 focus:ring-brandCyan outline-none transition-all placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest font-bold text-xs"
                />
              </div>
              <input
                type="tel"
                placeholder="Phone"
                className="w-full bg-zinc-50 border border-zinc-200 p-5 rounded-sm focus:border-brandCyan focus:ring-1 focus:ring-brandCyan outline-none transition-all placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest font-bold text-xs"
              />
              <textarea
                placeholder="Message"
                rows={5}
                className="w-full bg-zinc-50 border border-zinc-200 p-5 rounded-sm focus:border-brandCyan focus:ring-1 focus:ring-brandCyan outline-none transition-all placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest font-bold text-xs resize-none"
              ></textarea>
              <button
                type="button"
                className="bg-brandCyan hover:brightness-110 active:scale-95 text-white font-bold py-6 px-12 w-full md:w-auto uppercase tracking-[0.3em] text-[10px] shadow-2xl shadow-brandCyan/30 transition-all rounded-sm flex items-center justify-center gap-3"
              >
                <span>Submit Message</span>
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

          {/* Dealer Information */}
          <div className="flex flex-col fade-in">
            <h2 className="text-brandDark font-display text-4xl sm:text-5xl md:text-7xl uppercase tracking-tighter mb-8 md:mb-10 leading-none">
              Visit <span className="text-brandCyan">Us</span>
            </h2>

            <div className="bg-brandDark text-white p-8 md:p-14 shadow-2xl flex-grow border-l-8 border-brandCyan relative overflow-hidden">
              {/* Subtle glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-brandCyan/[0.03] rounded-full blur-[80px] pointer-events-none"></div>

              <h3 className="font-body font-semibold text-4xl mb-12 tracking-tight relative z-10">
                <span className="text-brandCyan">Corp</span>
                <span className="text-white">Auto</span>
              </h3>

              <div className="space-y-10 relative z-10">
                <div className="flex items-start space-x-6">
                  <MapPin className="text-brandCyan mt-1 shrink-0" size={24} />
                  <div>
                    <p className="font-bold text-[10px] mb-2 uppercase tracking-[0.2em] text-brandCyan/60">Location</p>
                    <p className="text-white text-lg font-bold leading-relaxed tracking-tight">2915 Hwy 129 S.<br />Cleveland, GA 30528</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <Phone className="text-brandCyan mt-1 shrink-0" size={24} />
                  <div>
                    <p className="font-bold text-[10px] mb-2 uppercase tracking-[0.2em] text-brandCyan/60">Phone</p>
                    <a href="tel:7068650040" className="text-white hover:text-brandCyan transition-colors text-lg font-bold tracking-tight">(706) 865-0040</a>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <Mail className="text-brandCyan mt-1 shrink-0" size={24} />
                  <div>
                    <p className="font-bold text-[10px] mb-2 uppercase tracking-[0.2em] text-brandCyan/60">Email</p>
                    <a href="mailto:Corpautos@gmail.com" className="text-white hover:text-brandCyan transition-colors text-lg font-bold tracking-tight">Corpautos@gmail.com</a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="mt-16 pt-12 border-t border-white/10 relative z-10">
                <p className="font-bold uppercase tracking-[0.3em] text-[10px] text-white/30 mb-8">Business Hours</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-zinc-500 uppercase text-[10px] tracking-widest">Tue - Fri</span>
                    <span className="font-bold text-xs uppercase tracking-widest text-white">9 AM - 7 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-zinc-500 uppercase text-[10px] tracking-widest">Saturday</span>
                    <span className="font-bold text-xs uppercase tracking-widest text-white">9 AM - 5 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-zinc-500 uppercase text-[10px] tracking-widest">Mon & Sun</span>
                    <span className="font-bold text-xs uppercase tracking-widest text-zinc-600 italic">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Financing Banner — Enhanced */}
        <div id="financing" className="fade-in">
          <div className="bg-brandDark text-white p-12 md:p-20 relative overflow-hidden rounded-sm border border-white/[0.06]">
            {/* Animated glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brandCyan/[0.06] rounded-full blur-[100px] animate-[financePulse_4s_ease-in-out_infinite] pointer-events-none"></div>

            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
              backgroundImage: `linear-gradient(rgba(0,170,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,170,255,0.5) 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }}></div>

            <div className="relative z-10 text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-3 bg-brandCyan/10 border border-brandCyan/20 px-6 py-3 rounded-full mb-8">
                <CreditCard size={16} className="text-brandCyan" />
                <span className="text-brandCyan text-[10px] font-bold uppercase tracking-[0.3em]">All Credit Welcome</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-7xl uppercase tracking-tighter mb-6 leading-none">
                <span className="text-brandCyan">Financing</span> Available
              </h2>
              <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                Everyone deserves a chance. We work with all credit situations to get you on the road.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm">
                <div className="flex items-center gap-2 text-zinc-500">
                  <CheckCircle size={16} className="text-brandCyan" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Bad Credit OK</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-500">
                  <CheckCircle size={16} className="text-brandCyan" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">First Time Buyers</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-500">
                  <CheckCircle size={16} className="text-brandCyan" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">In-House Options</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes financePulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        }
      `}</style>
    </section>
  );
};
