import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Device } from '@/types';
import { mockDevices } from '@/data/mockData';

interface DeviceState {
  devices: Device[];
  addDevice: (device: {
    name: string;
    type: string;
    location: string;
    temperature?: number;
  }) => void;
  deleteDevice: (id: string) => void;
  updateDevice: (id: string, device: Partial<Device>) => void;
  resetDevices: () => void;
}

export const useDeviceStore = create<DeviceState>()(
  persist(
    (set) => ({
      devices: mockDevices,
      
      addDevice: (device) => {
        const newDevice: Device = {
          id: `IOT-${Math.floor(Math.random() * 10000)
            .toString()
            .padStart(4, '0')}`,
          name: device.name,
          type: device.type,
          location: device.location,
          status: 'online',
          lastSeen: new Date(),
          healthScore: 95,
          temperature: device.temperature || 22.5,
          uptime: 99.5,
        };
        
        set((state) => ({
          devices: [...state.devices, newDevice],
        }));
      },
      
      deleteDevice: (id) => {
        set((state) => ({
          devices: state.devices.filter((d) => d.id !== id),
        }));
      },
      
      updateDevice: (id, updatedDevice) => {
        set((state) => ({
          devices: state.devices.map((d) =>
            d.id === id ? { ...d, ...updatedDevice } : d
          ),
        }));
      },
      
      resetDevices: () => {
        set({ devices: mockDevices });
      },
    }),
    {
      name: 'device-storage',
      deserialize: (str) => {
        const parsed = JSON.parse(str);
        // Convert date strings back to Date objects
        if (parsed.state?.devices) {
          parsed.state.devices = parsed.state.devices.map((device: any) => ({
            ...device,
            lastSeen: new Date(device.lastSeen),
          }));
        }
        return parsed;
      },
    }
  )
);
