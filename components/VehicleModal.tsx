
import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Phone, Calendar, Gauge, Cog, Droplets, Info } from 'lucide-react';
import { Vehicle } from '../types';

interface VehicleModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
}

export const VehicleModal: React.FC<VehicleModalProps> = ({ vehicle, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setCurrentImageIndex(0);
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  const images = vehicle?.images || (vehicle?.imageUrl ? [vehicle.imageUrl] : []);

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, nextImage, prevImage, onClose]);

  if (!vehicle) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.95)' }}
    >
      <div className={`relative bg-brandWhite w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-sm transform transition-transform duration-300 ${isOpen ? 'scale-100' : 'scale-95'}`}>

        {/* Header */}
        <div className="sticky top-0 z-10 flex justify-between items-center p-6 bg-brandWhite border-b border-zinc-100">
          <div className="font-display text-lg tracking-widest uppercase text-brandCyan font-bold">Vehicle Details</div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
            <X size={28} className="text-brandDark" />
          </button>
        </div>

        <div className="p-6 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Gallery */}
            <div className="space-y-6">
              <div className="relative aspect-[16/9] overflow-hidden bg-zinc-900 group rounded-sm">
                {images.length > 0 ? (
                  <>
                    <img
                      src={images[currentImageIndex]}
                      alt={vehicle.model}
                      className="w-full h-full object-cover"
                    />
                    {images.length > 1 && (
                      <>
                        <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-brandCyan text-white transition-all rounded-full opacity-0 group-hover:opacity-100">
                          <ChevronLeft size={24} />
                        </button>
                        <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-brandCyan text-white transition-all rounded-full opacity-0 group-hover:opacity-100">
                          <ChevronRight size={24} />
                        </button>
                        <div className="absolute bottom-6 right-6 z-20 bg-brandDark/80 backdrop-blur-md px-4 py-2 rounded-sm text-[10px] font-bold tracking-[0.2em] text-white border border-white/10 uppercase">
                          {currentImageIndex + 1} / {images.length}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className="vehicle-placeholder h-full bg-gradient-to-br from-[#0A0A0A] to-[#1a1a1a] flex items-center justify-center">
                    <div className="text-center">
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#00AAFF" stroke-width="1.5" className="mx-auto mb-4">
                        <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M5 17H3v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0H9" />
                      </svg>
                      <span className="block text-brandCyan/60 font-display text-xs uppercase tracking-[0.2em]">Photo Coming Soon</span>
                    </div>
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-5 md:grid-cols-6 gap-2">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImageIndex(i)}
                      className={`aspect-video overflow-hidden border-2 transition-all ${i === currentImageIndex ? 'border-brandCyan scale-95' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img} className="w-full h-full object-cover" alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between">
              <div className="mb-10">
                <div className="flex items-center space-x-3 mb-6">
                  <span className="bg-brandCyan text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest">{vehicle.category}</span>
                  {vehicle.isFeatured && <span className="bg-brandDark text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest">Featured</span>}
                </div>
                <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-2 text-brandDark leading-none">
                  {vehicle.year} {vehicle.make}
                </h2>
                <h3 className="font-display text-2xl md:text-3xl text-zinc-400 uppercase tracking-tighter mb-8 leading-none">
                  {vehicle.model}{vehicle.trim ? ` ${vehicle.trim}` : ''}
                </h3>
                <div className="inline-block bg-zinc-50 px-8 py-5 border-l-4 border-brandCyan mb-10">
                  <p className="text-zinc-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Asking Price</p>
                  <p className="text-4xl text-brandCyan font-bold tracking-tighter italic leading-none">{vehicle.price}</p>
                </div>

                <div className="grid grid-cols-2 gap-x-12 gap-y-6 mb-12">
                  {[
                    { label: 'Year', value: vehicle.year },
                    { label: 'Make', value: vehicle.make },
                    { label: 'Model', value: vehicle.model },
                    { label: 'Trim', value: vehicle.trim || '—' },
                    { label: 'Mileage', value: vehicle.mileage },
                    { label: 'Drivetrain', value: vehicle.drivetrain || '—' },
                    { label: 'Transmission', value: vehicle.transmission || 'Automatic' },
                    { label: 'Stock #', value: vehicle.stockNumber },
                  ].map((spec, idx) => (
                    <div key={idx} className="border-b border-zinc-100 pb-2">
                      <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-zinc-300 mb-1">{spec.label}</p>
                      <p className="text-brandDark font-bold text-sm uppercase tracking-widest">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href="tel:7068650040"
                  className="flex items-center justify-center space-x-4 bg-brandCyan text-white w-full py-6 rounded-sm font-bold uppercase tracking-[0.3em] shadow-2xl shadow-brandCyan/40 hover:brightness-110 transition-all active:scale-95 text-xs mb-4"
                >
                  <Phone size={20} />
                  <span>Call About This Vehicle</span>
                </a>
                <p className="text-center text-[9px] uppercase tracking-widest text-zinc-400 font-bold">
                  Stock #: <span className="text-brandDark">{vehicle.stockNumber}</span> | Reference this ID when calling
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
