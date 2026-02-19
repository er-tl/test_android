import React, { useState, useEffect } from 'react';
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
  Sun
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { PhoneState, INITIAL_PHONE_STATE, TASKS, VolumeMode } from './types.ts';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [phoneState, setPhoneState] = useState<PhoneState>(INITIAL_PHONE_STATE);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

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
  };

  const updateState = (updates: Partial<PhoneState>) => {
    setPhoneState(prev => ({ ...prev, ...updates }));
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans flex flex-col md:flex-row items-center justify-center p-4 gap-8">
      {/* Task Panel */}
      <div className="w-full md:w-80 space-y-6 order-2 md:order-1">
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
      <div className="relative order-1 md:order-2">
        {/* Physical Frame */}
        <div className="w-[320px] h-[640px] bg-[#151619] rounded-[3rem] p-3 shadow-2xl border-[8px] border-[#2A2B2E] relative overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#151619] rounded-b-2xl z-50 flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gray-800" />
            <div className="w-8 h-1 rounded-full bg-gray-800" />
          </div>

          {/* Screen */}
          <div className="w-full h-full bg-black rounded-[2.2rem] overflow-hidden relative">
            {/* Status Bar */}
            <div className="h-10 px-6 flex items-center justify-between text-white text-[11px] font-medium z-40 relative">
              <span>{formatTime(currentTime)}</span>
              <div className="flex items-center gap-1.5">
                {phoneState.airplaneMode && <Plane size={12} />}
                {phoneState.wifiEnabled && !phoneState.airplaneMode && <Wifi size={12} />}
                {phoneState.bluetoothEnabled && <Bluetooth size={12} />}
                <Signal size={12} />
                <Battery size={12} />
              </div>
            </div>

            {/* Content Container */}
            <div className="absolute inset-0 pt-10 pb-16 overflow-hidden">
              <AnimatePresence mode="wait">
                {!phoneState.currentApp ? (
                  <HomeScreen key="home" onOpenApp={toggleApp} phoneState={phoneState} />
                ) : phoneState.currentApp === 'settings' ? (
                  <SettingsApp 
                    key="settings" 
                    onClose={() => toggleApp(null)} 
                    phoneState={phoneState}
                    updateState={updateState}
                  />
                ) : null}
              </AnimatePresence>
            </div>

            {/* Navigation Bar */}
            <div className="absolute bottom-0 inset-x-0 h-16 flex items-center justify-center gap-12 z-40">
              <button className="text-white/40 hover:text-white transition-colors">
                <div className="w-4 h-4 border-2 border-current rounded-sm" />
              </button>
              <button 
                onClick={() => toggleApp(null)}
                className="text-white/40 hover:text-white transition-colors"
              >
                <div className="w-5 h-5 border-2 border-current rounded-full" />
              </button>
              <button className="text-white/40 hover:text-white transition-colors">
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
                  className="absolute inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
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

function HomeScreen({ onOpenApp, phoneState }: { onOpenApp: (app: string) => void, phoneState: PhoneState }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="h-full w-full p-6 flex flex-col"
    >
      <div className="flex-1 grid grid-cols-4 gap-4 content-start">
        <AppIcon 
          icon={<Settings className="text-white" />} 
          label="Paramètres" 
          color="bg-gray-500" 
          onClick={() => onOpenApp('settings')} 
        />
        <AppIcon icon={<div className="w-full h-full bg-blue-500 rounded-xl" />} label="Phone" color="bg-blue-500" />
        <AppIcon icon={<div className="w-full h-full bg-green-500 rounded-xl" />} label="Messages" color="bg-green-500" />
        <AppIcon icon={<div className="w-full h-full bg-red-500 rounded-xl" />} label="Photos" color="bg-red-500" />
      </div>

      <div className="h-20 bg-white/10 backdrop-blur-md rounded-3xl p-3 grid grid-cols-4 gap-3">
        <div className="bg-blue-600 rounded-2xl" />
        <div className="bg-green-600 rounded-2xl" />
        <div className="bg-orange-600 rounded-2xl" />
        <div className="bg-purple-600 rounded-2xl" />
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
      <span className="text-[10px] text-white font-medium opacity-80 group-hover:opacity-100">{label}</span>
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
      <div className="p-4 border-b flex items-center gap-4">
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

