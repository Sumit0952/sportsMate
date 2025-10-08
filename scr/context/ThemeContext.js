import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext(null);

const LIGHT = {
  background: '#ffffff',
  text: '#111827',
  subtext: '#6b7280',
  card: '#f9fafb',
  primary: '#2563eb'
};

const DARK = {
  background: '#0f172a',
  text: '#f8fafc',
  subtext: '#94a3b8',
  card: '#020617',
  primary: '#60a5fa'
};

export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState('light');
  const [theme, setTheme] = useState(LIGHT);

  useEffect(() => {
    let mounted = true;
    async function restore() {
      const t = await AsyncStorage.getItem('theme');
      if (!mounted) return;
      if (t === 'dark') { setThemeName('dark'); setTheme(DARK); }
      else { setThemeName('light'); setTheme(LIGHT); }
    }
    restore();
    return () => { mounted = false; }
  }, []);

  const toggle = async () => {
    const next = themeName === 'light' ? 'dark' : 'light';
    setThemeName(next);
    setTheme(next === 'light' ? LIGHT : DARK);
    await AsyncStorage.setItem('theme', next);
  };

  return (
    <ThemeContext.Provider value={{ themeName, theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

export default ThemeContext;
