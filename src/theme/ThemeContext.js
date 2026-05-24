import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const lightTheme = {
  mode: 'light',
  background: '#f2f3f7',
  card: '#ffffff',
  text: '#1a1a2e',
  textSecondary: '#8e8e93',
  headerBg: '#1a1a2e',
  headerText: '#ffffff',
  accent: '#ff6b35',
  accentLight: '#fff0e6',
  border: '#f0f0f0',
  divider: '#f2f3f7',
  tabBar: '#ffffff',
  tabBarBorder: '#f0f0f0',
  statusBarStyle: 'dark-content',
  statusBarBg: '#1a1a2e',
  inputBg: '#f2f3f7',
  aiSectionBg: '#1a1a2e',
  skeleton: '#e8e8ed',
  success: '#34c759',
  error: '#ff3b30',
  info: '#007aff',
  orange: '#ff9500',
  purple: '#af52de',
  matland: '#2E7D32',
  matlandBg: '#f8fffb',
  matlandBorder: '#e8f5e9',
  badgeBg: '#fff0e6',
  badgeText: '#ff6b35',
  shadow: '#000',
  shadowOpacity: 0.04,
};

const darkTheme = {
  mode: 'dark',
  background: '#121212',
  card: '#1e1e1e',
  text: '#f5f5f7',
  textSecondary: '#a0a0a5',
  headerBg: '#0d0d0d',
  headerText: '#f5f5f7',
  accent: '#ff6b35',
  accentLight: '#2a1a10',
  border: '#2a2a2a',
  divider: '#2a2a2a',
  tabBar: '#1a1a1a',
  tabBarBorder: '#2a2a2a',
  statusBarStyle: 'light-content',
  statusBarBg: '#0d0d0d',
  inputBg: '#2a2a2a',
  aiSectionBg: '#0d0d0d',
  skeleton: '#2a2a2a',
  success: '#34c759',
  error: '#ff453a',
  info: '#0a84ff',
  orange: '#ff9f0a',
  purple: '#bf5af2',
  matland: '#34c759',
  matlandBg: '#1a2a1a',
  matlandBorder: '#2a4a2a',
  badgeBg: '#3a1a10',
  badgeText: '#ff6b35',
  shadow: '#000',
  shadowOpacity: 0.2,
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState('light');

  // Try to load saved theme from storage on mount
  useEffect(() => {
    try {
      const saved = localStorage?.getItem?.('@hardwarewize_theme');
      if (saved === 'dark' || saved === 'light') {
        setThemeMode(saved);
      }
    } catch (e) {
      // ignore localStorage errors
    }
  }, []);

  const setTheme = useCallback((mode) => {
    setThemeMode(mode);
    try {
      localStorage?.setItem?.('@hardwarewize_theme', mode);
    } catch (e) {
      // ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(themeMode === 'light' ? 'dark' : 'light');
  }, [themeMode, setTheme]);

  const theme = themeMode === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, mode: themeMode, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    return { theme: lightTheme, mode: 'light', setTheme: () => {}, toggleTheme: () => {} };
  }
  return context;
}