import React, { useState, useMemo, useEffect, useRef } from 'react';
import { INVENTORY } from '../constants';
import { VehicleCategory, Vehicle } from '../types';
import { Gauge, ArrowRight, Award, Car, Clock, Star } from 'lucide-react';
import { Divider } from './Divider';

interface InventoryProps {
  onVehicleClick: (v: Vehicle) => void;
}

// Animated counter hook
const useCountUp = (target: number, duration: number = 2000, trigger: boolean = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [trigger, target, duration]);
  return count;
};

export const Inventory: React.FC<InventoryProps> = ({ onVehicleClick }) => {
  const [activeCategory, setActiveCategory] = useState<VehicleCategory>(VehicleCategory.ALL);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const filteredVehicles = useMemo(() => {
    if (activeCategory === VehicleCategory.ALL) return INVENTORY;
    return INVENTORY.filter(v => v.category === activeCategory);
  }, [activeCategory]);

  const categories = Object.values(VehicleCategory);

  // Observe stats bar for count-up trigger
  useEffect(() => {
    if (!statsRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.5 }
    );
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const vehicleCount = useCountUp(INVENTORY.length, 1500, statsVisible);
  const yearsCount = useCountUp(15, 1500, statsVisible);

  return (
    <section id="inventory" className="bg-brandWhite py-0 px-0">
      {/* Stats Counter Bar */}
      <div ref={statsRef} className="bg-white border-b border-zinc-100 py-0">
        <div className="max-w-7xl mx-auto grid grid-cols-3 divide-x divide-zinc-100">
          <div className="py-10 md:py-14 px-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Car size={18} className="text-brandCyan hidden sm:block" />
              <span className="font-display text-3xl md:text-5xl text-brandDark tracking-tighter">{vehicleCount}+</span>
            </div>
            <p className="text-[8px] md:text-[10px] text-zinc-400 uppercase tracking-[0.3em] font-bold">Vehicles In Stock</p>
          </div>
          <div className="py-10 md:py-14 px-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Clock size={18} className="text-brandCyan hidden sm:block" />
              <span className="font-display text-3xl md:text-5xl text-brandDark tracking-tighter">{yearsCount}+</span>
            </div>
            <p className="text-[8px] md:text-[10px] text-zinc-400 uppercase tracking-[0.3em] font-bold">Years Serving N. Georgia</p>
          </div>
          <div className="py-10 md:py-14 px-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Star size={18} className="text-brandCyan hidden sm:block" />
              <span className="font-display text-3xl md:text-5xl text-brandDark tracking-tighter">4.8</span>
            </div>
            <p className="text-[8px] md:text-[10px] text-zinc-400 uppercase tracking-[0.3em] font-bold">Google Rating</p>
          </div>
        </div>
      </div>

      {/* Inventory Content */}
      <div className="py-24 md:py-32 px-5 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col mb-16 md:mb-24">
            <div className="fade-in">
              <h2 className="text-brandDark font-display text-4xl sm:text-5xl md:text-7xl uppercase tracking-tighter mb-4 leading-none text-center">
                Our <span className="text-brandCyan">Inventory</span>
              </h2>
              <div className="w-24 h-1 bg-brandCyan mx-auto mb-10"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 pb-4 lg:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-8 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-sm transition-all active:scale-95 ${activeCategory === cat
                      ? 'bg-brandCyan text-white shadow-xl shadow-brandCyan/30'
                      : 'bg-white text-zinc-400 hover:text-brandCyan border border-zinc-200'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {filteredVehicles.map((vehicle, index) => (
              <div
                key={vehicle.id}
                onClick={() => onVehicleClick(vehicle)}
                className="group cursor-pointer bg-white rounded-sm overflow-hidden border border-zinc-200 shadow-sm transition-all duration-500 md:hover:shadow-[0_20px_60px_rgba(0,170,255,0.12)] md:hover:-translate-y-2 md:hover:border-brandCyan/20 active:bg-zinc-50 fade-in"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {/* Image with reveal animation */}
                <div className="relative aspect-video overflow-hidden bg-zinc-100">
                  {vehicle.imageUrl ? (
                    <img
                      src={vehicle.imageUrl}
                      alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-1000 md:group-hover:scale-110"
                    />
                  ) : (
                    <div className="vehicle-placeholder h-full bg-gradient-to-br from-[#0A0A0A] to-[#1a1a1a] flex items-center justify-center">
                      <div className="text-center">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00AAFF" strokeWidth="1.5" className="mx-auto mb-3 opacity-40">
                          <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M5 17H3v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0H9" />
                        </svg>
                        <span className="block text-brandCyan/40 font-display text-[10px] uppercase tracking-[0.2em]">Photo Coming Soon</span>
                      </div>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brandDark/60 via-transparent to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-500"></div>

                  {vehicle.isFeatured && (
                    <div className="absolute top-4 left-4 bg-brandCyan text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest shadow-lg flex items-center space-x-2">
                      <Award size={12} />
                      <span>FEATURED</span>
                    </div>
                  )}

                  {/* Quick view text on hover */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 md:group-hover:opacity-100 transition-all duration-500 translate-y-4 md:group-hover:translate-y-0">
                    <span className="text-white text-[9px] font-bold uppercase tracking-[0.3em] bg-brandDark/60 backdrop-blur-md px-4 py-2 rounded-sm border border-white/10">Quick View</span>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <div className="mb-6">
                    <h3 className="font-display text-xl md:text-2xl text-brandDark uppercase leading-tight tracking-tight mb-2">
                      {vehicle.year} {vehicle.make} {vehicle.model}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="text-brandCyan font-bold text-xl md:text-2xl italic">
                        {vehicle.price}
                      </div>
                      <div className="flex items-center space-x-2 text-zinc-400">
                        <Gauge size={14} className="text-brandCyan/50" />
                        <span className="text-xs font-bold uppercase tracking-widest">{vehicle.mileage}</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-brandWhite text-brandCyan border border-brandCyan py-5 font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center justify-center space-x-3 transition-all hover:bg-brandCyan hover:text-white hover:shadow-lg active:scale-95">
                    <span>View Details</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5">
        <Divider />
      </div>
    </section>
  );
};
