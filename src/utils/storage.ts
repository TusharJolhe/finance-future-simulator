import type { FinancialGoal, UserPreferences, StorageData } from '../types';

const STORAGE_KEY = 'finance_simulator_data';

const defaultPreferences: UserPreferences = {
  currency: 'USD',
  theme: 'light',
};

const defaultData: StorageData = {
  goals: [],
  preferences: defaultPreferences,
};

function getStorageData(): StorageData {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data) as StorageData;
    }
  } catch {
    console.error('Error reading from localStorage');
  }
  return { ...defaultData };
}

function setStorageData(data: StorageData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    console.error('Error writing to localStorage');
  }
}

export function saveGoal(goal: FinancialGoal): void {
  const data = getStorageData();
  const existingIndex = data.goals.findIndex((g) => g.id === goal.id);
  if (existingIndex >= 0) {
    data.goals[existingIndex] = { ...goal, updatedAt: new Date().toISOString() };
  } else {
    data.goals.push({ ...goal, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  setStorageData(data);
}

export function getGoals(): FinancialGoal[] {
  return getStorageData().goals;
}

export function deleteGoal(id: string): void {
  const data = getStorageData();
  data.goals = data.goals.filter((g) => g.id !== id);
  setStorageData(data);
}

export function getPreferences(): UserPreferences {
  return getStorageData().preferences;
}

export function setPreferences(preferences: Partial<UserPreferences>): void {
  const data = getStorageData();
  data.preferences = { ...data.preferences, ...preferences };
  setStorageData(data);
}

export function exportData(): string {
  return JSON.stringify(getStorageData(), null, 2);
}

export function importData(jsonData: string): boolean {
  try {
    const data = JSON.parse(jsonData) as StorageData;
    setStorageData(data);
    return true;
  } catch {
    return false;
  }
}

export function clearAllData(): void {
  localStorage.removeItem(STORAGE_KEY);
}
