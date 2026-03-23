import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { UserMode } from '@/src/types/user';

type AppContextType = {
  mode: UserMode;
  setMode: (mode: UserMode) => void;
  savedPlaceIds: string[];
  toggleSavePlace: (id: string) => void;
  isPlaceSaved: (id: string) => boolean;
  savedEventIds: string[];
  toggleSaveEvent: (id: string) => void;
  isEventSaved: (id: string) => boolean;
};

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  mode: 'tia_mode',
  savedPlaces: 'tia_saved_places',
  savedEvents: 'tia_saved_events',
} as const;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setModeState] = useState<UserMode>('visitor');
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([]);
  const [savedEventIds, setSavedEventIds] = useState<string[]>([]);

  useEffect(() => {
    const load = async () => {
      const [storedMode, storedPlaces, storedEvents] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.mode),
        AsyncStorage.getItem(STORAGE_KEYS.savedPlaces),
        AsyncStorage.getItem(STORAGE_KEYS.savedEvents),
      ]);
      if (storedMode === 'visitor' || storedMode === 'local') setModeState(storedMode);
      if (storedPlaces) setSavedPlaceIds(JSON.parse(storedPlaces));
      if (storedEvents) setSavedEventIds(JSON.parse(storedEvents));
    };
    load();
  }, []);

  const setMode = useCallback((m: UserMode) => {
    setModeState(m);
    AsyncStorage.setItem(STORAGE_KEYS.mode, m);
  }, []);

  const toggleSavePlace = useCallback((id: string) => {
    setSavedPlaceIds((prev) => {
      const next = prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id];
      AsyncStorage.setItem(STORAGE_KEYS.savedPlaces, JSON.stringify(next));
      return next;
    });
  }, []);

  const isPlaceSaved = useCallback(
    (id: string) => savedPlaceIds.includes(id),
    [savedPlaceIds]
  );

  const toggleSaveEvent = useCallback((id: string) => {
    setSavedEventIds((prev) => {
      const next = prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id];
      AsyncStorage.setItem(STORAGE_KEYS.savedEvents, JSON.stringify(next));
      return next;
    });
  }, []);

  const isEventSaved = useCallback(
    (id: string) => savedEventIds.includes(id),
    [savedEventIds]
  );

  return (
    <AppContext.Provider
      value={{
        mode,
        setMode,
        savedPlaceIds,
        toggleSavePlace,
        isPlaceSaved,
        savedEventIds,
        toggleSaveEvent,
        isEventSaved,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
