export type VolumeMode = 'normal' | 'vibrate' | 'silent';

export interface PhoneState {
  volumeMode: VolumeMode;
  brightness: number; // 0-100
  wifiEnabled: boolean;
  bluetoothEnabled: boolean;
  airplaneMode: boolean;
  flashlightEnabled: boolean;
  isLocked: boolean;
  currentApp: string | null; // null for home screen
}

export interface Task {
  id: string;
  title: string;
  description: string;
  isCompleted: (state: PhoneState) => boolean;
}

export const INITIAL_PHONE_STATE: PhoneState = {
  volumeMode: 'normal',
  brightness: 80,
  wifiEnabled: true,
  bluetoothEnabled: false,
  airplaneMode: false,
  flashlightEnabled: false,
  isLocked: false,
  currentApp: null,
};

export const TASKS: Task[] = [
  {
    id: 'vibrate',
    title: 'Mode Vibreur',
    description: 'Mettez le téléphone en mode vibreur via les paramètres de son.',
    isCompleted: (state) => state.volumeMode === 'vibrate',
  },
  {
    id: 'airplane',
    title: 'Mode Avion',
    description: 'Activez le mode avion pour économiser de la batterie.',
    isCompleted: (state) => state.airplaneMode === true,
  },
  {
    id: 'brightness',
    title: 'Luminosité',
    description: 'Réduisez la luminosité à moins de 30%.',
    isCompleted: (state) => state.brightness < 30,
  },
];
