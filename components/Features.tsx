import React, { useEffect, useRef } from 'react';
import { ShieldCheck, DollarSign, Heart, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { Divider } from './Divider';

export const Features: React.FC = () => {
  const values = [
    {
      icon: <ShieldCheck className="text-brandCyan" size={36} />,
      title: "Premium Selection",
      desc: "From Bentleys and Porsches to dependable work trucks — hand-selected inventory that serves every need."
    },
    {
      icon: <DollarSign className="text-brandCyan" size={36} />,
      title: "Transparent Pricing",
      desc: "No hidden fees, no pressure. The price you see is the price you pay. We work with every budget."
    },
    {
      icon: <Heart className="text-brandCyan" size={36} />,
      title: "Family Owned",
      desc: "Serving North Georgia with honest deals for over 15 years. When you walk in, you're family."
    }
  ];

  // Double the testimonials for infinite scroll
  const scrollTestimonials = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div id="about" className="bg-brandDark overflow-hidden">
      {/* Values Section */}
      <section className="py-24 md:py-32 px-5">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16 md:mb-24 fade-in">
            <h2 className="text-white font-display text-4xl sm:text-5xl md:text-7xl uppercase tracking-tighter mb-4 leading-none">
              Why <span className="text-brandCyan">CorpAuto</span>
            </h2>
            <div className="w-24 h-1 bg-brandCyan mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">
            {values.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group relative fade-in p-10 md:p-12 border border-white/[0.03] md:hover:border-white/[0.08] transition-all duration-500 md:hover:bg-white/[0.02]">
                {/* Subtle top accent line */}
                <div className="w-8 h-[2px] bg-brandCyan/30 mb-8 group-hover:w-16 group-hover:bg-brandCyan/60 transition-all duration-500"></div>
                
                <div className="mb-6 transform transition-all duration-500 md:group-hover:scale-110">
                  {val.icon}
                </div>
                <h3 className="text-white font-display text-2xl md:text-3xl uppercase tracking-tighter mb-4 leading-none">
                  {val.title}
                </h3>
                <p className="text-zinc-500 leading-relaxed max-w-xs mx-auto text-sm">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="px-5">
        <Divider />
      </div>

      {/* Testimonials Section — Auto-scrolling Ticker */}
      <section className="py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-16 md:mb-20 fade-in">
            <h2 className="text-white font-display text-4xl sm:text-5xl md:text-7xl uppercase tracking-tighter mb-4 leading-none">
              What Our <span className="text-brandCyan">Clients</span> Say
            </h2>
            <div className="w-24 h-1 bg-brandCyan mx-auto"></div>
          </div>
        </div>

        {/* Scrolling Ticker */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-brandDark to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-brandDark to-transparent z-10 pointer-events-none"></div>

          {/* Ticker track */}
          <div className="flex animate-[ticker_40s_linear_infinite] hover:[animation-play-state:paused]">
            {scrollTestimonials.map((t, i) => (
              <div
                key={`${t.id}-${i}`}
                className="flex-shrink-0 w-[340px] md:w-[480px] mx-4 md:mx-6 p-8 md:p-10 border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm hover:border-brandCyan/30 transition-all duration-500 group"
              >
                <Quote className="text-brandCyan mb-6 opacity-30 group-hover:opacity-60 transition-opacity" size={28} />
                <p className="text-white/70 italic leading-relaxed mb-8 text-sm md:text-base group-hover:text-white/90 transition-colors">
                  "{t.quote}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-[1px] bg-brandCyan/50"></div>
                  <span className="text-brandCyan font-bold uppercase tracking-[0.2em] text-[10px]">{t.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="px-5">
        <Divider />
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
};
