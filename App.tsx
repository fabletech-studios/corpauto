import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Inventory } from './components/Inventory';
import { Features } from './components/Features';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VehicleModal } from './components/VehicleModal';
import { AdminPanel } from './components/AdminPanel';
import { AdminLogin } from './components/AdminLogin';
import { Vehicle } from './types';
import { Phone } from 'lucide-react';

// Loading Screen Component
const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setFadeOut(true), 300);
          setTimeout(() => onComplete(), 1200);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 80);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[200] bg-[#050508] flex flex-col items-center justify-center transition-all duration-700 ${fadeOut ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}>
      {/* Logo */}
      <div className="mb-12">
        <h1 className="font-body font-semibold text-5xl md:text-7xl tracking-tight">
          <span className="text-brandCyan">Corp</span>
          <span className="text-white">Auto</span>
        </h1>
      </div>

      {/* Progress bar */}
      <div className="w-48 md:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-brandCyan rounded-full transition-all duration-200 ease-out shadow-[0_0_20px_rgba(0,170,255,0.6)]"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      <p className="text-zinc-600 text-[9px] uppercase tracking-[0.4em] font-bold">
        Loading Experience
      </p>
    </div>
  );
};

const App: React.FC = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(window.location.hash || '#/');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.05,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Re-observe after loading completes
    if (!isLoading) {
      setTimeout(() => {
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach((el) => observer.observe(el));
      }, 100);
    }

    return () => observer.disconnect();
  }, [currentRoute, isLoading]);

  const handleVehicleClick = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  if (currentRoute === '#/admin') {
    if (!isAdminAuthenticated) {
      return <AdminLogin onLoginSuccess={() => setIsAdminAuthenticated(true)} />;
    }
    return <AdminPanel onLogout={() => setIsAdminAuthenticated(false)} />;
  }

  return (
    <div className="min-h-screen bg-brandDark">
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <Navbar />

      <main>
        <Hero />

        <div className="fade-in">
          <Inventory onVehicleClick={handleVehicleClick} />
        </div>

        <div className="fade-in">
          <Features />
        </div>

        <div className="fade-in">
          <Contact />
        </div>
      </main>

      <Footer />

      <VehicleModal
        vehicle={selectedVehicle}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Mobile Sticky Call Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[80] p-4 bg-brandDark/80 backdrop-blur-2xl border-t border-white/10">
        <a
          href="tel:7068650040"
          className="flex items-center justify-center space-x-4 bg-brandCyan text-white w-full py-5 rounded-sm font-bold text-sm uppercase tracking-[0.3em] shadow-[0_-15px_40px_rgba(0,170,255,0.25)] active:scale-95 transition-transform"
        >
          <Phone size={18} />
          <span>Call: (706) 865-0040</span>
        </a>
      </div>
    </div>
  );
};

export default App;
