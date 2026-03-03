import React, { useState, useEffect, useRef } from 'react';
import { 
  Wifi, 
  Bluetooth, 
  Plane, 
  Volume2, 
  VolumeX, 
  Vibrate, 
  Settings, 
  Home, 
  ChevronLeft, 
  Battery, 
  Signal,
  CheckCircle2,
  Trophy,
  Smartphone,
  Sun,
  Phone,
  Mail,
  Image as ImageIcon,
  MapPin,
  Play,
  MessageCircle,
  Search,
  CloudSun,
  Flashlight,
  RotateCw,
  Moon,
  Cast
} from 'lucide-react';
import { motion, AnimatePresence, useDragControls } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { PhoneState, INITIAL_PHONE_STATE, TASKS, VolumeMode } from './types.ts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Placeholder for the user's provided image
const WALLPAPER_URL = "https://picsum.photos/seed/android/1080/1920";

export default function App() {
  const [phoneState, setPhoneState] = useState<PhoneState>(INITIAL_PHONE_STATE);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isQuickSettingsOpen, setIsQuickSettingsOpen] = useState(false);
  const [isRecentAppsOpen, setIsRecentAppsOpen] = useState(false);

  const currentTask = TASKS[currentTaskIndex];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentTask && currentTask.isCompleted(phoneState)) {
      setShowSuccess(true);
      const timer = setTimeout(() => {
        setShowSuccess(false);
        if (currentTaskIndex < TASKS.length - 1) {
          setCurrentTaskIndex(prev => prev + 1);
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [phoneState, currentTask, currentTaskIndex]);

  const toggleApp = (app: string | null) => {
    setPhoneState(prev => ({ ...prev, currentApp: app }));
    setIsQuickSettingsOpen(false);
    setIsRecentAppsOpen(false);
  };

  const updateState = (updates: Partial<PhoneState>) => {
    setPhoneState(prev => ({ ...prev, ...updates }));
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  const handleBack = () => {
    if (isQuickSettingsOpen) {
      setIsQuickSettingsOpen(false);
    } else if (isRecentAppsOpen) {
      setIsRecentAppsOpen(false);
    } else if (phoneState.currentApp) {
      toggleApp(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans flex flex-col md:flex-row items-center justify-center p-4 gap-8">
      {/* Flashlight Halo Effect */}
      <AnimatePresence>
        {phoneState.flashlightEnabled && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[800px] bg-white/20 blur-[120px] rounded-full" />
            <div className="absolute top-[20%] left-1/2 -translate-x-[200px] w-32 h-32 bg-white/40 blur-[40px] rounded-full" />
            <div className="absolute top-[20%] left-1/2 translate-x-[80px] w-32 h-32 bg-white/40 blur-[40px] rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Task Panel */}
      <div className="w-full md:w-80 space-y-6 order-2 md:order-1 z-10">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-black/5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Objectif Actuel</h2>
          {currentTaskIndex < TASKS.length ? (
            <div className="space-y-3">
              <h3 className="text-2xl font-bold leading-tight">{currentTask.title}</h3>
              <p className="text-gray-600">{currentTask.description}</p>
              <div className="pt-4 flex items-center gap-2 text-sm font-medium text-indigo-600">
                <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-indigo-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentTaskIndex / TASKS.length) * 100}%` }}
                  />
                </div>
                <span>{currentTaskIndex + 1} / {TASKS.length}</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
              <h3 className="text-xl font-bold">Félicitations !</h3>
              <p className="text-gray-600">Vous avez maîtrisé toutes les tâches.</p>
              <button 
                onClick={() => {
                  setCurrentTaskIndex(0);
                  setPhoneState(INITIAL_PHONE_STATE);
                }}
                className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Recommencer
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-black/5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Tâches</h2>
          <div className="space-y-3">
            {TASKS.map((task, idx) => (
              <div key={task.id} className="flex items-center gap-3">
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center border",
                  idx < currentTaskIndex ? "bg-green-500 border-green-500 text-white" : 
                  idx === currentTaskIndex ? "border-indigo-600 text-indigo-600" : "border-gray-200 text-gray-300"
                )}>
                  {idx < currentTaskIndex ? <CheckCircle2 size={14} /> : <span className="text-xs font-bold">{idx + 1}</span>}
                </div>
                <span className={cn(
                  "text-sm font-medium",
                  idx < currentTaskIndex ? "text-gray-400 line-through" : 
                  idx === currentTaskIndex ? "text-gray-900" : "text-gray-400"
                )}>
                  {task.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phone Simulator */}
      <div className="relative order-1 md:order-2 z-10">
        {/* Physical Frame */}
        <div className="w-[320px] h-[640px] bg-[#151619] rounded-[3rem] p-3 shadow-2xl border-[8px] border-[#2A2B2E] relative overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#151619] rounded-b-2xl z-[70] flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gray-800" />
            <div className="w-8 h-1 rounded-full bg-gray-800" />
          </div>

          {/* Screen */}
          <div className="w-full h-full bg-black rounded-[2.2rem] overflow-hidden relative">
            {/* Wallpaper */}
            <div 
              className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-500"
              style={{ 
                backgroundImage: `url(${WALLPAPER_URL})`,
                filter: (phoneState.currentApp || isRecentAppsOpen) ? 'blur(10px) brightness(0.7)' : 'none'
              }}
            />

            {/* Status Bar - Clickable to open Quick Settings */}
            <div 
              onClick={() => setIsQuickSettingsOpen(true)}
              className="h-10 px-6 flex items-center justify-between text-white text-[11px] font-medium z-[60] relative cursor-pointer hover:bg-white/5 transition-colors"
            >
              <span>{formatTime(currentTime)}</span>
              <div className="flex items-center gap-1.5">
                {phoneState.volumeMode === 'vibrate' && <Vibrate size={12} />}
                {phoneState.volumeMode === 'silent' && <VolumeX size={12} />}
                {phoneState.volumeMode === 'normal' && <Volume2 size={12} />}
                {phoneState.airplaneMode && <Plane size={12} />}
                {phoneState.wifiEnabled && !phoneState.airplaneMode && <Wifi size={12} />}
                {phoneState.bluetoothEnabled && <Bluetooth size={12} />}
                <Signal size={12} />
                <Battery size={12} />
              </div>
            </div>

            {/* Quick Settings Panel */}
            <AnimatePresence>
              {isQuickSettingsOpen && (
                <motion.div 
                  initial={{ y: '-100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="absolute inset-0 bg-black/80 backdrop-blur-xl z-[100] p-6 pt-12 flex flex-col gap-8"
                >
                  <div className="flex items-center justify-between text-white">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold">{formatTime(currentTime)}</span>
                      <span className="text-xs opacity-60 uppercase tracking-wider">{formatDate(currentTime)}</span>
                    </div>
                    <button 
                      onClick={() => setIsQuickSettingsOpen(false)}
                      className="p-2 bg-white/10 rounded-full"
                    >
                      <ChevronLeft size={20} className="rotate-90" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <QuickSettingToggle 
                      active={phoneState.wifiEnabled && !phoneState.airplaneMode} 
                      icon={<Wifi size={20} />} 
                      label="Wi-Fi" 
                      onClick={() => !phoneState.airplaneMode && updateState({ wifiEnabled: !phoneState.wifiEnabled })}
                      disabled={phoneState.airplaneMode}
                    />
                    <QuickSettingToggle 
                      active={phoneState.bluetoothEnabled} 
                      icon={<Bluetooth size={20} />} 
                      label="Bluetooth" 
                      onClick={() => updateState({ bluetoothEnabled: !phoneState.bluetoothEnabled })}
                    />
                    <QuickSettingToggle 
                      active={phoneState.airplaneMode} 
                      icon={<Plane size={20} />} 
                      label="Avion" 
                      onClick={() => updateState({ airplaneMode: !phoneState.airplaneMode })}
                    />
                    <QuickSettingToggle 
                      active={phoneState.flashlightEnabled} 
                      icon={<Flashlight size={20} />} 
                      label="Lampe" 
                      onClick={() => updateState({ flashlightEnabled: !phoneState.flashlightEnabled })}
                    />
                    <QuickSettingToggle 
                      active={true} 
                      icon={<RotateCw size={20} />} 
                      label="Rotation" 
                    />
                    <QuickSettingToggle 
                      active={false} 
                      icon={<Cast size={20} />} 
                      label="Cast" 
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4 text-white">
                      <Sun size={18} className="opacity-60" />
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={phoneState.brightness}
                        onChange={(e) => updateState({ brightness: parseInt(e.target.value) })}
                        className="flex-1 h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
                      />
                      <Sun size={18} />
                    </div>
                    <div className="flex items-center gap-4 text-white">
                      <VolumeX size={18} className="opacity-60" />
                      <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white" style={{ width: '70%' }} />
                      </div>
                      <Volume2 size={18} />
                    </div>
                  </div>

                  <div className="mt-auto flex justify-between items-center text-white/60">
                    <button 
                      onClick={() => toggleApp('settings')}
                      className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors"
                    >
                      <Settings size={20} />
                    </button>
                    <button className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors"><Moon size={20} /></button>
                    <button className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors"><Smartphone size={20} /></button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Recent Apps Overlay */}
            <AnimatePresence>
              {isRecentAppsOpen && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/40 backdrop-blur-md z-[80] flex items-center justify-center p-8"
                  onClick={() => setIsRecentAppsOpen(false)}
                >
                  <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
                    {['settings', 'gmail', 'maps', 'whatsapp', 'phone', 'messages', 'galerie', 'playstore'].map((app) => (
                      <motion.div 
                        key={app}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleApp(app);
                        }}
                        className="min-w-[160px] h-[280px] bg-white rounded-2xl shadow-xl flex flex-col snap-center overflow-hidden cursor-pointer"
                      >
                        <div className="p-3 border-b flex items-center gap-2">
                          <div className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center">
                            {app === 'settings' && <Settings size={14} />}
                            {app === 'gmail' && <Mail size={14} />}
                            {app === 'maps' && <MapPin size={14} />}
                            {app === 'whatsapp' && <MessageCircle size={14} />}
                            {app === 'phone' && <Phone size={14} />}
                            {app === 'messages' && <Mail size={14} />}
                            {app === 'galerie' && <ImageIcon size={14} />}
                            {app === 'playstore' && <Play size={14} />}
                          </div>
                          <span className="text-xs font-bold capitalize">{app}</span>
                        </div>
                        <div className="flex-1 bg-gray-50 flex items-center justify-center">
                          <span className="text-[10px] text-gray-400 uppercase tracking-widest">Aperçu</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Content Container */}
            <div className="absolute inset-0 pt-10 pb-16 overflow-hidden z-10">
              <AnimatePresence mode="wait">
                {!phoneState.currentApp ? (
                  <HomeScreen 
                    key="home" 
                    onOpenApp={toggleApp} 
                    phoneState={phoneState} 
                    currentTime={currentTime}
                  />
                ) : (
                  <AppContainer 
                    key={phoneState.currentApp}
                    app={phoneState.currentApp}
                    phoneState={phoneState}
                    updateState={updateState}
                    onClose={() => toggleApp(null)}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Navigation Bar */}
            <div className="absolute bottom-0 inset-x-0 h-16 flex items-center justify-center gap-12 z-40">
              <button 
                onClick={() => setIsRecentAppsOpen(!isRecentAppsOpen)}
                className="text-white/40 hover:text-white transition-colors p-2"
              >
                <div className="w-4 h-4 border-2 border-current rounded-sm" />
              </button>
              <button 
                onClick={() => toggleApp(null)}
                className="text-white/40 hover:text-white transition-colors p-2"
              >
                <div className="w-5 h-5 border-2 border-current rounded-full" />
              </button>
              <button 
                onClick={handleBack}
                className="text-white/40 hover:text-white transition-colors p-2"
              >
                <ChevronLeft size={24} />
              </button>
            </div>

            {/* Success Overlay */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 z-[110] flex items-center justify-center bg-black/40 backdrop-blur-sm"
                >
                  <div className="bg-white rounded-3xl p-8 text-center shadow-xl">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900">Tâche Réussie !</h4>
                    <p className="text-gray-500 text-sm mt-1">Passage à la suivante...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppContainer({ app, phoneState, updateState, onClose }: { 
  app: string, 
  phoneState: PhoneState, 
  updateState: (updates: Partial<PhoneState>) => void,
  onClose: () => void
}) {
  if (app === 'settings') {
    return <SettingsApp onClose={onClose} phoneState={phoneState} updateState={updateState} />;
  }

  const appConfig: Record<string, { title: string, color: string, icon: React.ReactNode }> = {
    gmail: { title: 'Gmail', color: 'bg-red-500', icon: <Mail size={20} /> },
    maps: { title: 'Maps', color: 'bg-green-600', icon: <MapPin size={20} /> },
    whatsapp: { title: 'WhatsApp', color: 'bg-emerald-500', icon: <MessageCircle size={20} /> },
    phone: { title: 'Téléphone', color: 'bg-blue-600', icon: <Phone size={20} /> },
    messages: { title: 'Messages', color: 'bg-green-600', icon: <Mail size={20} /> },
    galerie: { title: 'Galerie', color: 'bg-orange-500', icon: <ImageIcon size={20} /> },
    playstore: { title: 'Play Store', color: 'bg-blue-400', icon: <Play size={20} /> },
  };

  const config = appConfig[app] || { title: 'App', color: 'bg-gray-500', icon: <Smartphone size={20} /> };

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-white z-50 flex flex-col"
    >
      <div className={cn("pt-12 pb-4 px-4 text-white flex items-center gap-4", config.color)}>
        <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full">
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-2">
          {config.icon}
          <h2 className="text-lg font-bold">{config.title}</h2>
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center text-white mb-4 shadow-lg", config.color)}>
          {React.isValidElement(config.icon) ? React.cloneElement(config.icon as React.ReactElement<any>, { size: 40 }) : config.icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900">{config.title}</h3>
        <p className="text-gray-500 mt-2 text-sm">Cette application sera bientôt disponible avec toutes ses fonctionnalités.</p>
        
        {/* App-specific mock content */}
        {app === 'phone' && (
          <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-[200px]">
            {[1,2,3,4,5,6,7,8,9,'*',0,'#'].map(n => (
              <div key={n} className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-700">{n}</div>
            ))}
          </div>
        )}
        
        {app === 'galerie' && (
          <div className="mt-8 grid grid-cols-3 gap-2 w-full">
            {[1,2,3,4,5,6].map(n => (
              <div key={n} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img src={`https://picsum.photos/seed/${n+20}/200`} alt="gallery" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}

        {app === 'whatsapp' && (
          <div className="mt-8 w-full space-y-4">
            {[1,2,3].map(n => (
              <div key={n} className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">U{n}</div>
                <div className="flex-1 border-b pb-2">
                  <p className="font-bold text-sm">Utilisateur {n}</p>
                  <p className="text-xs text-gray-400">Dernier message...</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function HomeScreen({ onOpenApp, phoneState, currentTime }: { onOpenApp: (app: string) => void, phoneState: PhoneState, currentTime: Date }) {
  const formatTime = (date: Date) => date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const formatDate = (date: Date) => date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="h-full w-full p-6 flex flex-col gap-6"
    >
      {/* Weather Widget */}
      <div className="bg-white/10 backdrop-blur-md rounded-[2rem] p-5 text-white flex justify-between items-center shadow-lg border border-white/10">
        <div>
          <p className="text-3xl font-bold tracking-tight">{formatTime(currentTime)}</p>
          <p className="text-xs opacity-80 font-medium uppercase tracking-wider">{formatDate(currentTime)}</p>
        </div>
        <div className="text-right">
          <CloudSun size={32} className="ml-auto mb-1" />
          <p className="text-lg font-bold">18°C</p>
          <p className="text-[10px] opacity-60">Bruxelles</p>
        </div>
      </div>

      {/* Google Search Widget */}
      <div className="bg-white rounded-full px-4 py-2.5 flex items-center gap-3 shadow-lg">
        <div className="w-5 h-5 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-full h-full">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        </div>
        <span className="text-sm text-gray-400 flex-1">Rechercher...</span>
        <div className="flex items-center gap-3 text-gray-400">
          <Search size={16} />
          <div className="w-px h-4 bg-gray-200" />
          <div className="w-4 h-4 rounded-full border-2 border-current" />
        </div>
      </div>

      {/* App Grid */}
      <div className="flex-1 grid grid-cols-4 gap-y-6 content-start">
        <AppIcon 
          icon={<Settings className="text-white" />} 
          label="Paramètres" 
          color="bg-gray-500" 
          onClick={() => onOpenApp('settings')} 
        />
        <AppIcon 
          icon={<MapPin className="text-white" />} 
          label="Maps" 
          color="bg-green-600" 
          onClick={() => onOpenApp('maps')}
        />
        <AppIcon 
          icon={<Mail className="text-white" />} 
          label="Gmail" 
          color="bg-red-500" 
          onClick={() => onOpenApp('gmail')}
        />
        <AppIcon 
          icon={<Play className="text-white" />} 
          label="Play Store" 
          color="bg-blue-400" 
          onClick={() => onOpenApp('playstore')}
        />
        <AppIcon 
          icon={<MessageCircle className="text-white" />} 
          label="WhatsApp" 
          color="bg-emerald-500" 
          onClick={() => onOpenApp('whatsapp')}
        />
      </div>

      {/* Dock */}
      <div className="h-20 bg-white/10 backdrop-blur-md rounded-[2rem] p-3 grid grid-cols-4 gap-3 shadow-xl border border-white/10">
        <AppIcon icon={<Phone className="text-white" />} label="Téléphone" color="bg-blue-600" onClick={() => onOpenApp('phone')} />
        <AppIcon icon={<Mail className="text-white" />} label="Messages" color="bg-green-600" onClick={() => onOpenApp('messages')} />
        <AppIcon icon={<ImageIcon className="text-white" />} label="Galerie" color="bg-orange-500" onClick={() => onOpenApp('galerie')} />
        <AppIcon icon={<div className="w-full h-full bg-indigo-600 rounded-xl" />} label="Chrome" color="bg-indigo-600" />
      </div>
    </motion.div>
  );
}

function AppIcon({ icon, label, color, onClick }: { icon: React.ReactNode, label: string, color: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center gap-1.5 group"
    >
      <div className={cn(
        "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform active:scale-90",
        color
      )}>
        {icon}
      </div>
      <span className="text-[10px] text-white font-medium opacity-80 group-hover:opacity-100 truncate w-full px-1">{label}</span>
    </button>
  );
}

function SettingsApp({ onClose, phoneState, updateState }: { 
  onClose: () => void, 
  phoneState: PhoneState, 
  updateState: (updates: Partial<PhoneState>) => void 
}) {
  const [view, setView] = useState<'main' | 'sound' | 'display' | 'network'>('main');

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-white z-50 flex flex-col"
    >
      {/* Settings Header */}
      <div className="pt-12 pb-4 px-4 border-b flex items-center gap-4">
        {view !== 'main' && (
          <button onClick={() => setView('main')} className="p-1 hover:bg-gray-100 rounded-full">
            <ChevronLeft size={20} />
          </button>
        )}
        <h2 className="text-lg font-bold">
          {view === 'main' ? 'Paramètres' : 
           view === 'sound' ? 'Son et vibrations' : 
           view === 'display' ? 'Affichage' : 'Réseau'}
        </h2>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto">
        {view === 'main' && (
          <div className="divide-y">
            <SettingsItem 
              icon={<Wifi size={18} className="text-blue-500" />} 
              label="Réseau et Internet" 
              onClick={() => setView('network')} 
            />
            <SettingsItem 
              icon={<Volume2 size={18} className="text-orange-500" />} 
              label="Son et vibrations" 
              onClick={() => setView('sound')} 
            />
            <SettingsItem 
              icon={<Sun size={18} className="text-yellow-500" />} 
              label="Affichage" 
              onClick={() => setView('display')} 
            />
          </div>
        )}

        {view === 'network' && (
          <div className="p-4 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Plane size={20} className="text-gray-500" />
                <div>
                  <p className="font-medium">Mode Avion</p>
                  <p className="text-xs text-gray-500">Désactive toutes les connexions</p>
                </div>
              </div>
              <Switch 
                checked={phoneState.airplaneMode} 
                onChange={(val) => updateState({ airplaneMode: val })} 
              />
            </div>
            <div className="flex items-center justify-between opacity-50">
              <div className="flex items-center gap-3">
                <Wifi size={20} className="text-gray-500" />
                <p className="font-medium">Wi-Fi</p>
              </div>
              <Switch checked={phoneState.wifiEnabled && !phoneState.airplaneMode} disabled />
            </div>
          </div>
        )}

        {view === 'sound' && (
          <div className="p-4 space-y-8">
            <div className="grid grid-cols-3 gap-2">
              <VolumeModeButton 
                active={phoneState.volumeMode === 'normal'} 
                icon={<Volume2 size={20} />} 
                label="Son" 
                onClick={() => updateState({ volumeMode: 'normal' })}
              />
              <VolumeModeButton 
                active={phoneState.volumeMode === 'vibrate'} 
                icon={<Vibrate size={20} />} 
                label="Vibreur" 
                onClick={() => updateState({ volumeMode: 'vibrate' })}
              />
              <VolumeModeButton 
                active={phoneState.volumeMode === 'silent'} 
                icon={<VolumeX size={20} />} 
                label="Muet" 
                onClick={() => updateState({ volumeMode: 'silent' })}
              />
            </div>
            
            <div className="space-y-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Volumes</p>
              <div className="space-y-6">
                <VolumeSlider label="Média" value={70} />
                <VolumeSlider label="Appels" value={85} />
                <VolumeSlider label="Alarme" value={100} />
              </div>
            </div>
          </div>
        )}

        {view === 'display' && (
          <div className="p-4 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-medium">Luminosité</p>
                <span className="text-sm text-gray-500">{phoneState.brightness}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={phoneState.brightness}
                onChange={(e) => updateState({ brightness: parseInt(e.target.value) })}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Luminosité adaptative</p>
                  <p className="text-xs text-gray-500">Optimise la luminosité selon l'éclairage</p>
                </div>
                <Switch checked={false} />
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function SettingsItem({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
          {icon}
        </div>
        <span className="font-medium text-gray-700">{label}</span>
      </div>
      <ChevronLeft size={18} className="rotate-180 text-gray-300" />
    </button>
  );
}

function Switch({ checked, onChange, disabled }: { checked: boolean, onChange?: (val: boolean) => void, disabled?: boolean }) {
  return (
    <button 
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "w-11 h-6 rounded-full transition-colors relative",
        checked ? "bg-indigo-600" : "bg-gray-200",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <motion.div 
        animate={{ x: checked ? 22 : 2 }}
        className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm"
      />
    </button>
  );
}

function VolumeModeButton({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all",
        active ? "bg-indigo-50 border-indigo-600 text-indigo-600" : "bg-white border-gray-100 text-gray-400 hover:border-gray-200"
      )}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );
}

function VolumeSlider({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-medium text-gray-500">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-gray-300" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function QuickSettingToggle({ active, icon, label, onClick, disabled }: { active: boolean, icon: React.ReactNode, label: string, onClick?: () => void, disabled?: boolean }) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className="flex flex-col items-center gap-2 group disabled:opacity-30"
    >
      <div className={cn(
        "w-14 h-14 rounded-3xl flex items-center justify-center transition-all active:scale-95",
        active ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"
      )}>
        {icon}
      </div>
      <span className="text-[10px] text-white font-medium opacity-60">{label}</span>
    </button>
  );
}

