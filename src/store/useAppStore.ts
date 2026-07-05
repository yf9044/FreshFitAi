import { create } from 'zustand';
import { FoodItem, Habit } from '../types';
import { mockFridgeItems, mockHabits } from '../mockData';

interface AppState {
  fridgeItems: FoodItem[];
  habits: Habit[];
  waterGlasses: number;
  waterTarget: number;
  addFridgeItem: (item: Omit<FoodItem, 'id' | 'addedDate'>) => void;
  updateFridgeItem: (id: string, updates: Partial<FoodItem>) => void;
  removeFridgeItem: (id: string) => void;
  toggleHabit: (id: string) => void;
  addWaterGlass: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  fridgeItems: mockFridgeItems,
  habits: mockHabits,
  waterGlasses: 6,
  waterTarget: 8,

  addFridgeItem: (item) =>
    set((state) => ({
      fridgeItems: [
        {
          ...item,
          id: `food-${Date.now()}`,
          addedDate: new Date().toISOString(),
        },
        ...state.fridgeItems,
      ],
    })),

  updateFridgeItem: (id, updates) =>
    set((state) => ({
      fridgeItems: state.fridgeItems.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    })),

  removeFridgeItem: (id) =>
    set((state) => ({
      fridgeItems: state.fridgeItems.filter((item) => item.id !== id),
    })),

  toggleHabit: (id) =>
    set((state) => ({
      habits: state.habits.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              completedToday: !habit.completedToday,
              streak: habit.completedToday ? Math.max(habit.streak - 1, 0) : habit.streak + 1,
            }
          : habit
      ),
    })),

  addWaterGlass: () =>
    set((state) => ({
      waterGlasses: Math.min(state.waterGlasses + 1, state.waterTarget),
    })),
}));
