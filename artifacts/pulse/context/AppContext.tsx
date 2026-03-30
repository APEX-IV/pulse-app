import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import type { Language } from "../constants/i18n";

interface User {
  id: string;
  username: string;
  phone: string;
  role: "patient" | "doctor";
}

interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled";
}

interface AppContextValue {
  user: User | null;
  setUser: (user: User | null) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isDark: boolean;
  toggleDark: () => void;
  appointments: Appointment[];
  addAppointment: (appt: Appointment) => void;
  cancelAppointment: (id: string) => void;
  isLoggedIn: boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [user, setUserState] = useState<User | null>(null);
  const [language, setLanguageState] = useState<Language>("en");
  const [isDark, setIsDark] = useState(systemScheme === "dark");
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const storedUser = await AsyncStorage.getItem("pulse_user");
        const storedLang = await AsyncStorage.getItem("pulse_lang");
        const storedDark = await AsyncStorage.getItem("pulse_dark");
        const storedAppts = await AsyncStorage.getItem("pulse_appointments");

        if (storedUser) setUserState(JSON.parse(storedUser));
        if (storedLang) setLanguageState(storedLang as Language);
        if (storedDark !== null) setIsDark(JSON.parse(storedDark));
        if (storedAppts) setAppointments(JSON.parse(storedAppts));
      } catch {}
    })();
  }, []);

  const setUser = useCallback((u: User | null) => {
    setUserState(u);
    if (u) {
      AsyncStorage.setItem("pulse_user", JSON.stringify(u));
    } else {
      AsyncStorage.removeItem("pulse_user");
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    AsyncStorage.setItem("pulse_lang", lang);
  }, []);

  const toggleDark = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      AsyncStorage.setItem("pulse_dark", JSON.stringify(next));
      return next;
    });
  }, []);

  const addAppointment = useCallback((appt: Appointment) => {
    setAppointments((prev) => {
      const next = [appt, ...prev];
      AsyncStorage.setItem("pulse_appointments", JSON.stringify(next));
      return next;
    });
  }, []);

  const cancelAppointment = useCallback((id: string) => {
    setAppointments((prev) => {
      const next = prev.map((a) =>
        a.id === id ? { ...a, status: "cancelled" as const } : a
      );
      AsyncStorage.setItem("pulse_appointments", JSON.stringify(next));
      return next;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        language,
        setLanguage,
        isDark,
        toggleDark,
        appointments,
        addAppointment,
        cancelAppointment,
        isLoggedIn: !!user,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
