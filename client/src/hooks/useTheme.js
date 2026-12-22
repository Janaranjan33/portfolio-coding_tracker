import { useEffect, useState } from 'react';
export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio_theme') || 'dark');
  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);
  return { theme, toggleTheme: () => setTheme(v => v === 'dark' ? 'light' : 'dark') };
}
