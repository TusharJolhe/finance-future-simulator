import { useState, useEffect, useCallback } from 'react';
import type { CurrencyCode, Theme, FinancialGoal } from '../types';
import { getGoals, saveGoal, deleteGoal, getPreferences, setPreferences } from '../utils/storage';

export function useGoals() {
  const [goals, setGoals] = useState<FinancialGoal[]>([]);

  useEffect(() => {
    setGoals(getGoals());
  }, []);

  const addGoal = useCallback((goal: FinancialGoal) => {
    saveGoal(goal);
    setGoals(getGoals());
  }, []);

  const removeGoal = useCallback((id: string) => {
    deleteGoal(id);
    setGoals(getGoals());
  }, []);

  const updateGoal = useCallback((goal: FinancialGoal) => {
    saveGoal(goal);
    setGoals(getGoals());
  }, []);

  return { goals, addGoal, removeGoal, updateGoal };
}

export function useCurrency() {
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');

  useEffect(() => {
    setCurrencyState(getPreferences().currency);
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setPreferences({ currency: code });
    setCurrencyState(code);
  }, []);

  return { currency, setCurrency };
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('light');

  useEffect(() => {
    setThemeState(getPreferences().theme);
  }, []);

  const setTheme = useCallback((newTheme: Theme) => {
    setPreferences({ theme: newTheme });
    setThemeState(newTheme);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(newTheme);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  }, [theme, setTheme]);

  return { theme, setTheme, toggleTheme };
}
