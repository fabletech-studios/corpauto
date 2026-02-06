
import React, { useState, useEffect } from 'react';
import {
  LogOut,
  Image as ImageIcon,
  LayoutDashboard,
  Settings,
  Sparkles,
  CheckCircle2,
  Circle,
  Maximize2,
  X,
  Zap,
  ChevronRight,
  Loader2,
  Layers,
  Monitor
} from 'lucide-react';
import { INVENTORY } from '../constants';
import { Vehicle } from '../types';

type Preset = 'Signature' | 'Clean White' | 'Outdoor' | 'Night';

interface AdminPanelProps {
  onLogout: () => void;
}

type View = 'dashboard' | 'enhancer' | 'inventory' | 'settings';

export const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState<View>('enhancer');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    return INVENTORY.map(v => ({ ...v, isEnhanced: v.id === 'bentley-06' }));
  });

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(null);
  const [activePreset, setActivePreset] = useState<Preset>('Signature');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processingIndex, setProcessingIndex] = useState(0);
  const [compareSliderPos, setCompareSliderPos] = useState(50);

  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });

  const enhancedCount = vehicles.filter(v => v.isEnhanced).length;
  const remainingCount = vehicles.length - enhancedCount;

  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 3000);
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleBatchProcess = () => {
    if (selectedIds.length === 0) return;
    setIsProcessing(true);
    setProcessingProgress(0);
    setProcessingIndex(0);

    let progress = 0;
    let index = 0;

    const interval = setInterval(() => {
      progress += 2;
      if (progress >= 100) {
        setProcessingProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setVehicles(prev => prev.map(v =>
            selectedIds.includes(v.id) ? { ...v, isEnhanced: true } : v
          ));
          setIsProcessing(false);
          setSelectedIds([]);
          showToast(`Successfully enhanced ${selectedIds.length} vehicles`);
        }, 500);
      } else {
        setProcessingProgress(progress);
        const newIndex = Math.floor((progress / 100) * selectedIds.length);
        if (newIndex !== index && newIndex < selectedIds.length) {
          index = newIndex;
          setProcessingIndex(index);
        }
      }
    }, 50);
  };

  const simulateEnhancement = (v: Vehicle) => {
    setIsProcessing(true);
    setProcessingProgress(0);
    setTimeout(() => {
      setVehicles(prev => prev.map(item =>
        item.id === v.id ? { ...item, isEnhanced: true } : item
      ));
      setIsProcessing(false);
      setActiveVehicle({ ...v, isEnhanced: true });
      showToast(`${v.year} ${v.make} enhanced successfully`);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col md:flex-row font-body text-brandDark">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-6 bg-brandDark text-white sticky top-0 z-[100] border-b border-white/5">
        <div className="flex items-center space-x-3">
          <h1 className="font-body font-semibold text-xl tracking-tight">
            <span className="text-brandCyan">Corp</span>Auto
          </h1>
          <span className="text-[8px] bg-brandCyan/20 text-brandCyan px-2 py-0.5 rounded-full uppercase tracking-widest border border-brandCyan/30">Admin</span>
        </div>
        <div className="flex items-center space-x-4">
          <a href="#/" className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Back to Site</a>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-white">
            <X size={24} className={mobileMenuOpen ? 'block' : 'hidden'} />
            <Monitor size={24} className={mobileMenuOpen ? 'hidden' : 'block'} />
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[90] bg-brandDark text-white pt-24 p-8 md:hidden animate-in fade-in slide-in-from-top duration-300">
          <nav className="space-y-6">
            <MobileNavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={currentView === 'dashboard'} onClick={() => { setCurrentView('dashboard'); setMobileMenuOpen(false); }} />
            <MobileNavItem icon={<Sparkles size={20} />} label="Photo Enhancer" active={currentView === 'enhancer'} onClick={() => { setCurrentView('enhancer'); setMobileMenuOpen(false); }} />
            <MobileNavItem icon={<Layers size={20} />} label="Inventory" active={currentView === 'inventory'} onClick={() => { setCurrentView('inventory'); setMobileMenuOpen(false); }} />
            <MobileNavItem icon={<Settings size={20} />} label="Settings" active={currentView === 'settings'} onClick={() => { setCurrentView('settings'); setMobileMenuOpen(false); }} />
            <div className="pt-12 border-t border-white/10">
              <button
                onClick={() => { onLogout(); window.location.hash = '#/'; }}
                className="flex items-center space-x-4 text-red-400 py-4 font-bold uppercase tracking-widest text-xs"
              >
                <LogOut size={20} />
                <span>Sign Out</span>
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Sidebar (Desktop) */}
      <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-brandDark text-white hidden md:flex flex-col fixed h-full z-20 transition-all duration-300 border-r border-white/5`}>
        <div className={`p-8 border-b border-white/5 flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
          {!sidebarCollapsed && (
            <div>
              <h1 className="font-body font-semibold text-2xl tracking-tight">
                <span className="text-brandCyan">Corp</span>Auto
              </h1>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Admin Portal</p>
            </div>
          )}
          {sidebarCollapsed && <Monitor className="text-brandCyan" size={24} />}
        </div>

        <nav className="flex-grow py-8 px-4 space-y-2">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active={currentView === 'dashboard'} collapsed={sidebarCollapsed} onClick={() => setCurrentView('dashboard')} />
          <NavItem icon={<Sparkles size={18} />} label="Photo Enhancer" active={currentView === 'enhancer'} collapsed={sidebarCollapsed} onClick={() => setCurrentView('enhancer')} />
          <NavItem icon={<Layers size={18} />} label="Inventory" active={currentView === 'inventory'} collapsed={sidebarCollapsed} onClick={() => setCurrentView('inventory')} />
          <NavItem icon={<Settings size={18} />} label="Settings" active={currentView === 'settings'} collapsed={sidebarCollapsed} onClick={() => setCurrentView('settings')} />
        </nav>

        <div className="p-8 border-t border-white/5">
          <button
            onClick={() => { window.location.hash = '#/'; onLogout(); }}
            className={`flex items-center space-x-3 text-zinc-500 hover:text-red-400 transition-colors text-[10px] uppercase tracking-widest font-bold ${sidebarCollapsed ? 'justify-center' : ''}`}
          >
            <LogOut size={16} />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-grow ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'} min-h-screen transition-all duration-300`}>
        {/* Stats Bar */}
        <div className="bg-white border-b border-zinc-100 flex overflow-x-auto hide-scrollbar sticky top-0 md:relative z-10">
          <StatBox label="Total Vehicles" value={vehicles.length.toString()} />
          <StatBox label="Enhanced" value={enhancedCount.toString()} color="text-green-500" />
          <StatBox label="Remaining" value={remainingCount.toString()} color="text-zinc-400" />
          <div className="flex-grow"></div>
          <div className="hidden lg:flex items-center px-8 border-l border-zinc-100 space-x-4">
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-tight">System Status</p>
              <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Connected</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        </div>

        <div className="p-6 md:p-12">
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'inventory' && <InventoryView vehicles={vehicles} />}
          {currentView === 'settings' && <SettingsView />}

          {currentView === 'enhancer' && (
            <>
              <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-6 md:space-y-0">
                <div>
                  <h2 className="text-3xl font-display uppercase tracking-tight">Photo <span className="text-brandCyan">Enhancer</span></h2>
                  <p className="text-zinc-500 text-[10px] mt-1 uppercase tracking-widest font-bold opacity-60">AI Showroom Engine v2.5</p>
                </div>

                <div className="flex items-center space-x-4">
                  <button
                    disabled={selectedIds.length === 0 || isProcessing}
                    onClick={handleBatchProcess}
                    className={`hidden md:flex items-center space-x-3 px-8 py-4 bg-brandDark text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm transition-all shadow-xl ${selectedIds.length > 0 ? 'opacity-100 hover:shadow-brandCyan/20' : 'opacity-20 cursor-not-allowed'
                      }`}
                  >
                    <Zap size={14} className={`${selectedIds.length > 0 ? 'text-brandCyan animate-pulse' : 'text-white'}`} />
                    <span>Enhance Selection ({selectedIds.length})</span>
                  </button>
                </div>
              </header>

              {/* Mobile Sticky Batch Bar */}
              {selectedIds.length > 0 && !isProcessing && (
                <div className="md:hidden fixed bottom-0 left-0 right-0 z-[80] bg-brandDark p-6 border-t border-white/10 animate-in slide-in-from-bottom duration-300">
                  <button
                    onClick={handleBatchProcess}
                    className="w-full flex items-center justify-center space-x-3 py-4 bg-brandCyan text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm shadow-2xl"
                  >
                    <Zap size={14} className="text-white animate-pulse" />
                    <span>Enhance {selectedIds.length} {(selectedIds.length === 1 ? 'Vehicle' : 'Vehicles')}</span>
                  </button>
                </div>
              )}

              {/* Filters & Presets Bar */}
              <div className="bg-white p-6 shadow-sm border border-zinc-200 mb-8 flex flex-col xl:flex-row xl:items-center justify-between gap-8 rounded-sm">
                <div className="flex items-center space-x-8 overflow-x-auto pb-2 xl:pb-0 hide-scrollbar">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 whitespace-nowrap">Global Preset:</p>
                  {(['Signature', 'Clean White', 'Outdoor', 'Night'] as Preset[]).map(p => (
                    <button
                      key={p}
                      onClick={() => setActivePreset(p)}
                      className={`flex-shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] pb-2 border-b-2 transition-all hover:text-brandDark ${activePreset === p ? 'border-brandCyan text-brandDark' : 'border-transparent text-zinc-300'
                        }`}
                    >
                      {p === 'Signature' ? 'CorpAuto Signature' : p}
                    </button>
                  ))}
                </div>
                <div className="flex items-center space-x-2 bg-zinc-50 p-1 rounded-sm border border-zinc-100 self-start md:self-auto">
                  <button className="px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest bg-white shadow-sm border border-zinc-200 rounded-sm">All Stock</button>
                  <button className="px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Original Only</button>
                </div>
              </div>
              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {vehicles.map(vehicle => (
                  <div
                    key={vehicle.id}
                    className={`group bg-white border transition-all duration-300 overflow-hidden ${selectedIds.includes(vehicle.id) ? 'border-brandCyan ring-1 ring-brandCyan shadow-2xl shadow-brandCyan/10' : 'border-zinc-200 shadow-sm hover:shadow-lg'
                      }`}
                  >
                    <div className="relative aspect-video overflow-hidden cursor-pointer" onClick={() => toggleSelect(vehicle.id)}>
                      {vehicle.imageUrl ? (
                        <img src={vehicle.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
                      ) : (
                        <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                          <div className="text-center opacity-30">
                            <ImageIcon size={32} className="text-brandCyan mx-auto mb-2" />
                            <span className="text-[8px] uppercase tracking-widest">No Base Image</span>
                          </div>
                        </div>
                      )}

                      <div className="absolute top-3 left-3">
                        {selectedIds.includes(vehicle.id) ? (
                          <div className="bg-brandCyan text-white p-1 rounded-sm shadow-lg"><CheckCircle2 size={16} /></div>
                        ) : (
                          <div className="bg-white/40 backdrop-blur-md text-white p-1 rounded-sm border border-white/20"><Circle size={16} /></div>
                        )}
                      </div>

                      <div className={`absolute top-3 right-3 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.2em] rounded-sm backdrop-blur-md shadow-lg ${vehicle.isEnhanced ? 'bg-green-500 text-white' : 'bg-red-600 text-white'
                        }`}>
                        {vehicle.isEnhanced ? 'Enhanced' : 'Original'}
                      </div>
                    </div>

                    <div className="p-5 flex items-center justify-between border-t border-zinc-50">
                      <div className="min-w-0">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-800 truncate">{vehicle.year} {vehicle.make}</h3>
                        <p className="text-[10px] text-zinc-400 font-medium truncate mb-1">{vehicle.model}</p>
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-bold text-brandCyan">{vehicle.price}</span>
                          <span className="text-[8px] text-zinc-300 uppercase tracking-widest">{vehicle.mileage} miles</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActiveVehicle(vehicle); }}
                        className="p-3 text-zinc-300 hover:text-brandCyan hover:bg-brandCyan/5 rounded-sm transition-all"
                        title="Compare Views"
                      >
                        <Maximize2 size={16} />
                      </button>
                    </div>

                    {/* Subtle Hover Glow */}
                    <div className="absolute inset-0 border border-brandCyan opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Global Overlays */}
        {activeVehicle && (
          <ComparisonModal
            activeVehicle={activeVehicle}
            activePreset={activePreset}
            setActivePreset={setActivePreset}
            onClose={() => setActiveVehicle(null)}
            isProcessing={isProcessing}
            simulateEnhancement={simulateEnhancement}
          />
        )}

        {isProcessing && !activeVehicle && (
          <BatchOverlay
            progress={processingProgress}
            currentIndex={processingIndex}
            total={selectedIds.length}
            currentVehicle={vehicles.find(v => selectedIds[processingIndex] === v.id)}
          />
        )}

        {/* Toast Notification */}
        {toast.show && (
          <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[200] animate-in slide-in-from-bottom-8 duration-500">
            <div className="bg-brandDark text-white px-8 py-4 rounded-sm shadow-2xl border border-white/10 flex items-center space-x-4">
              <CheckCircle2 size={18} className="text-green-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{toast.message}</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Helper Components
const DashboardView: React.FC = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-white p-12 border border-zinc-100 rounded-sm text-center max-w-2xl">
      <h2 className="font-display text-4xl uppercase tracking-tighter mb-4 text-brandDark">Welcome to the <span className="text-brandCyan">Command Center</span></h2>
      <p className="text-zinc-500 uppercase tracking-widest text-[10px] font-bold mb-8">System v2.5 Online & Secured</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
        <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-sm">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Recent Activity</p>
          <p className="text-xs font-bold text-brandDark">Bentley Enhanced</p>
          <p className="text-[10px] text-zinc-400 mt-1">2 hours ago</p>
        </div>
        <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-sm">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Lead Status</p>
          <p className="text-xs font-bold text-brandDark">12 New Inquiries</p>
          <p className="text-[10px] text-zinc-400 mt-1">Check CRM sync</p>
        </div>
      </div>
    </div>
  </div>
);

const InventoryView: React.FC<{ vehicles: Vehicle[] }> = ({ vehicles }) => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-white border border-zinc-200 rounded-sm overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-zinc-50 border-b border-zinc-200">
          <tr>
            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Status</th>
            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Vehicle</th>
            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Price</th>
            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Stock #</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {vehicles.map(v => (
            <tr key={v.id} className="hover:bg-zinc-50 transition-colors">
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-[8px] font-bold uppercase tracking-widest rounded-full ${v.isEnhanced ? 'bg-green-100 text-green-700' : 'bg-zinc-100 text-zinc-500'}`}>
                  {v.isEnhanced ? 'Enhanced' : 'Original'}
                </span>
              </td>
              <td className="px-6 py-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-brandDark">{v.year} {v.make}</p>
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest">{v.model}</p>
              </td>
              <td className="px-6 py-4 text-[10px] font-bold text-brandCyan">{v.price}</td>
              <td className="px-6 py-4 text-[10px] text-zinc-400 font-mono">{v.stockNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const SettingsView: React.FC = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-white p-12 border border-zinc-100 rounded-sm flex flex-col items-center justify-center text-center">
      <Settings size={48} className="text-zinc-200 mb-6" />
      <h3 className="font-display text-2xl uppercase tracking-tighter text-brandDark">Settings Sidebar</h3>
      <p className="text-zinc-400 uppercase tracking-widest text-[10px] font-bold mt-2">Module Coming Soon</p>
    </div>
  </div>
);

const StatBox: React.FC<{ label: string, value: string, color?: string }> = ({ label, value, color = "text-brandDark" }) => (
  <div className="px-8 py-6 border-r border-zinc-100 min-w-[180px]">
    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-1">{label}</p>
    <p className={`text-2xl font-display uppercase tracking-tight ${color}`}>{value}</p>
  </div>
);

const NavItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, collapsed: boolean, onClick: () => void }> = ({ icon, label, active, collapsed, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center ${collapsed ? 'justify-center' : 'space-x-4 px-5'} py-4 transition-all duration-300 rounded-sm ${active ? 'bg-brandCyan text-white shadow-lg shadow-brandCyan/20' : 'text-zinc-500 hover:text-white hover:bg-white/5'
      }`}
  >
    <div className="shrink-0">{icon}</div>
    {!collapsed && <span className="text-[10px] uppercase tracking-[0.2em] font-bold">{label}</span>}
  </button>
);

const MobileNavItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-6 p-6 rounded-sm transition-all ${active ? 'bg-brandCyan text-white shadow-xl shadow-brandCyan/20' : 'bg-white/5 text-zinc-400'}`}
  >
    <div className={active ? 'text-white' : 'text-zinc-500'}>{icon}</div>
    <span className="text-xs font-bold uppercase tracking-[0.3em]">{label}</span>
    <div className="flex-grow"></div>
    <ChevronRight size={16} className="opacity-30" />
  </button>
);

const BatchOverlay: React.FC<{ progress: number, currentIndex: number, total: number, currentVehicle?: Vehicle }> = ({ progress, currentIndex, total, currentVehicle }) => (
  <div className="fixed inset-0 z-[110] bg-brandDark/95 backdrop-blur-3xl flex items-center justify-center p-8">
    <div className="w-full max-w-xl text-center space-y-12">
      <div className="flex justify-center mb-4">
        <Sparkles size={64} className="text-brandCyan animate-pulse" />
      </div>
      <div className="space-y-4">
        <h2 className="font-display text-4xl md:text-5xl uppercase tracking-tighter text-white">
          Enhancing <span className="text-brandCyan">Selection</span>
        </h2>
        {currentVehicle && (
          <p className="text-brandCyan/60 text-[10px] font-bold uppercase tracking-[0.4em] animate-pulse">
            Processing {currentIndex + 1} of {total}: {currentVehicle.year} {currentVehicle.make} {currentVehicle.model}
          </p>
        )}
      </div>
      <div className="space-y-6">
        <div className="h-1.5 bg-white/5 w-full rounded-full overflow-hidden border border-white/5">
          <div
            className="h-full bg-brandCyan transition-all duration-300 shadow-[0_0_15px_rgba(0,170,255,0.8)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 italic">Optimizing Showroom Lighting...</span>
          <span className="text-brandCyan font-display text-xl">{Math.floor(progress)}%</span>
        </div>
      </div>
    </div>
  </div>
);

const ComparisonModal: React.FC<{
  activeVehicle: Vehicle;
  activePreset: Preset;
  setActivePreset: (p: Preset) => void;
  onClose: () => void;
  isProcessing: boolean;
  simulateEnhancement: (v: Vehicle) => void;
}> = ({ activeVehicle, activePreset, setActivePreset, onClose, isProcessing, simulateEnhancement }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-8 lg:p-12 overflow-y-auto">
      <div className="absolute inset-0 bg-brandDark/95 backdrop-blur-xl animate-in fade-in" onClick={onClose}></div>

      <div className="relative w-full max-w-7xl h-full md:h-auto bg-white flex flex-col rounded-sm overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        <header className="p-4 md:p-8 border-b border-zinc-100 flex items-center justify-between bg-white sticky top-0 z-[110]">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-zinc-50 border border-zinc-100 flex items-center justify-center rounded-sm">
              <Sparkles size={20} className="text-brandCyan" />
            </div>
            <div>
              <h3 className="font-display text-lg md:text-2xl uppercase tracking-tighter text-brandDark">
                {activeVehicle.year} {activeVehicle.make} <span className="text-brandCyan">{activeVehicle.model}</span>
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400">Environment:</span>
                <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] text-brandCyan">{activePreset}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={onClose} className="p-3 hover:bg-zinc-50 rounded-full transition-all text-zinc-400 hover:text-brandDark">
              <X size={24} />
            </button>
          </div>
        </header>

        <div className="flex-grow flex flex-col lg:flex-row min-h-0 bg-white">
          {/* Split View Container */}
          <div
            ref={containerRef}
            className="lg:w-2/3 bg-black relative aspect-[4/3] md:aspect-video lg:aspect-auto overflow-hidden select-none touch-none"
            onMouseMove={(e) => handleMove(e.clientX)}
            onTouchMove={(e) => handleMove(e.touches[0].clientX)}
          >
            {/* Original (Bottom Layer) */}
            <div className="absolute inset-0 flex flex-col md:block">
              <img
                src={activeVehicle.imageUrl || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf'}
                className="h-1/2 md:h-full w-full md:w-full object-cover md:absolute md:inset-0"
                alt="Original"
              />
            </div>

            {/* Labels - Fixed */}
            <div className="absolute top-6 left-6 z-40 bg-brandDark/80 backdrop-blur-md px-4 py-2 rounded-sm text-[8px] md:text-[9px] uppercase font-bold tracking-[0.2em] text-white border border-white/10 hidden md:block">Enhanced (AI Showroom)</div>
            <div className="absolute top-6 right-6 z-40 bg-brandDark/80 backdrop-blur-md px-4 py-2 rounded-sm text-[8px] md:text-[9px] uppercase font-bold tracking-[0.2em] text-white border border-white/10 hidden md:block">Original Lot Photo</div>

            {/* Enhanced (Top Layer - clipped on desktop only for slider) */}
            <div
              className="absolute inset-0 z-10 hidden md:block"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <EnhancedImage
                id={activeVehicle.id}
                src={activeVehicle.imageUrl || ''}
                preset={activePreset}
                isEnhanced={activeVehicle.isEnhanced || false}
              />
            </div>

            {/* Mobile Stacked Logic */}
            <div className="absolute inset-0 z-20 md:hidden flex flex-col">
              <div className="flex-grow relative">
                <EnhancedImage
                  id={activeVehicle.id}
                  src={activeVehicle.imageUrl || ''}
                  preset={activePreset}
                  isEnhanced={activeVehicle.isEnhanced || false}
                />
                <div className="absolute bottom-4 left-4 z-40 bg-brandCyan px-3 py-1.5 rounded-sm text-[8px] uppercase font-bold tracking-widest text-white">Enhanced View</div>
              </div>
              <div className="h-12 bg-brandDark flex items-center justify-center">
                <div className="h-[1px] w-full bg-white/10"></div>
              </div>
              <div className="flex-grow relative">
                <img
                  src={activeVehicle.imageUrl || ''}
                  className="w-full h-full object-cover"
                  alt="Original"
                />
                <div className="absolute bottom-4 left-4 z-40 bg-zinc-800 px-3 py-1.5 rounded-sm text-[8px] uppercase font-bold tracking-widest text-white">Original View</div>
              </div>
            </div>

            {/* Slider Handle UI (Desktop Only) */}
            <div
              className="absolute top-0 bottom-0 z-30 hidden md:flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="h-full w-[2px] bg-brandCyan shadow-[0_0_20px_rgba(0,170,255,0.8)]"></div>
              <div className="absolute w-10 h-10 bg-brandCyan rounded-full border-4 border-white shadow-2xl flex items-center justify-center pointer-events-auto">
                <div className="flex space-x-1">
                  <div className="w-[1px] h-3 bg-white/40"></div>
                  <div className="w-[1px] h-3 bg-white/40"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:w-1/3 p-6 md:p-10 flex flex-col justify-between bg-zinc-50 border-l border-zinc-100 lg:overflow-y-auto">
            <div className="space-y-8 md:space-y-10">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-6">Select Showroom Preset</h4>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  {(['Signature', 'Clean White', 'Outdoor', 'Night'] as Preset[]).map(p => (
                    <button
                      key={p}
                      onClick={() => setActivePreset(p)}
                      className={`p-4 text-[10px] font-bold uppercase tracking-[0.2em] border transition-all rounded-sm flex flex-col items-center justify-center space-y-3 min-h-[80px] ${activePreset === p ? 'bg-brandDark text-white border-brandDark shadow-xl' : 'bg-white border-zinc-200 text-zinc-500 hover:border-brandCyan'
                        }`}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${activePreset === p ? 'bg-brandCyan scale-150 shadow-[0_0_10px_rgba(0,170,255,1)]' : 'bg-zinc-200'}`}></div>
                      <span>{p}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 border border-zinc-200 rounded-sm hidden sm:block">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6 flex items-center space-x-2">
                  <Sparkles size={16} className="text-brandCyan" />
                  <span>Applied Optimizations</span>
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold tracking-widest text-zinc-400 border-b border-zinc-100 pb-2">
                    <span>Showroom Flooring</span>
                    <span className="text-green-500">Active</span>
                  </div>
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold tracking-widest text-zinc-400 border-b border-zinc-100 pb-2">
                    <span>Studio Lighting</span>
                    <span className="text-green-500">Active</span>
                  </div>
                  <div className="flex items-center justify-between text-[9px] uppercase font-bold tracking-widest text-zinc-400 border-b border-zinc-100 pb-2">
                    <span>Background Subtraction</span>
                    <span className="text-brandCyan">Optimized</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-10 mt-10 border-t border-zinc-200 sticky bottom-0 bg-zinc-50 lg:relative lg:bg-transparent">
              {isProcessing ? (
                <div className="space-y-6">
                  <div className="flex flex-col items-center justify-center space-y-4 text-brandCyan">
                    <Loader2 className="animate-spin" size={32} />
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-center">AI Transformation In Progress...</span>
                  </div>
                  <div className="h-1 bg-zinc-200 w-full overflow-hidden rounded-full">
                    <div className="h-full bg-brandCyan animate-[progress_3s_ease-in-out_infinite]"></div>
                  </div>
                </div>
              ) : activeVehicle.isEnhanced ? (
                <div className="bg-green-50 border border-green-100 p-6 flex items-center space-x-5 text-green-700 rounded-sm">
                  <CheckCircle2 size={24} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest leading-none">Enhanced Successfully</p>
                    <p className="text-[10px] opacity-70 mt-2 font-medium">Ready for public listing.</p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => simulateEnhancement(activeVehicle)}
                  className="w-full bg-brandDark text-white py-6 rounded-sm font-bold uppercase tracking-[0.3em] text-[10px] flex items-center justify-center space-x-4 hover:bg-brandCyan transition-all shadow-2xl shadow-brandCyan/20"
                >
                  <Sparkles size={18} />
                  <span>Run AI Enhancement</span>
                </button>
              )}
              <p className="text-center text-[9px] text-zinc-400 mt-8 uppercase leading-relaxed tracking-[0.3em] font-medium max-w-[200px] mx-auto hidden lg:block">
                Powered by Neural Showroom Engine v2.5
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BENTLEY_ENHANCED_MAP: Record<Preset, string> = {
  'Signature': '/enhanced/bentley-signature.jpg',
  'Clean White': '/enhanced/bentley-white-studio.jpg',
  'Outdoor': '/enhanced/bentley-outdoor.jpg',
  'Night': '/enhanced/bentley-night.jpg',
};

const EnhancedImage: React.FC<{ id: string, src: string, preset: Preset, isEnhanced: boolean }> = ({ id, src, preset, isEnhanced }) => {
  if (id === 'bentley-06' && isEnhanced) {
    return (
      <div className="w-full h-full relative bg-zinc-950 flex items-center justify-center overflow-hidden">
        <img
          src={BENTLEY_ENHANCED_MAP[preset]}
          className="w-full h-full object-cover relative z-10"
          alt="Enhanced Bentley"
        />
      </div>
    );
  }

  const getFilter = () => {
    if (!isEnhanced) return 'contrast(1.1) brightness(0.9) grayscale(0.5)';
    switch (preset) {
      case 'Signature': return 'contrast(1.5) saturate(1.1) brightness(0.9) hue-rotate(-2deg) drop-shadow(0 20px 50px rgba(0,0,0,0.5))';
      case 'Clean White': return 'contrast(1.2) brightness(1.2) saturate(0.6)';
      case 'Outdoor': return 'contrast(1.1) brightness(1.1) saturate(1.5)';
      case 'Night': return 'contrast(1.7) brightness(0.7) saturate(1.8) hue-rotate(210deg)';
      default: return 'none';
    }
  };

  const getOverlay = () => {
    if (!isEnhanced) return 'none';
    switch (preset) {
      case 'Signature': return 'radial-gradient(circle at center, transparent 20%, rgba(0, 170, 255, 0.05) 50%, rgba(10, 10, 10, 0.9) 100%)';
      case 'Clean White': return 'linear-gradient(to bottom, rgba(255, 255, 255, 0.2), transparent, rgba(255, 255, 255, 0.2))';
      case 'Outdoor': return 'linear-gradient(rgba(135, 206, 235, 0.1), transparent)';
      case 'Night': return 'radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(10, 10, 10, 0.8) 80%)';
      default: return 'none';
    }
  };

  return (
    <div className="w-full h-full relative bg-zinc-950 flex items-center justify-center overflow-hidden">
      {isEnhanced && preset === 'Outdoor' && (
        <div className="absolute inset-0 opacity-20 grayscale scale-110 blur-[2px]">
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=40" className="w-full h-full object-cover" alt="" />
        </div>
      )}
      <img
        src={src}
        className="w-full h-full object-cover relative z-10"
        style={{ filter: getFilter() }}
        alt="Enhanced"
      />
      <div
        className="absolute inset-0 pointer-events-none z-20 transition-all duration-700"
        style={{ background: getOverlay() }}
      ></div>
      {isEnhanced && preset === 'Signature' && (
        <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-brandCyan/20 to-transparent z-25"></div>
      )}
    </div>
  );
};
