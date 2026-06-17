import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TableFilters {
  search: string;
  status: string;
  region: string;
  page: number;
}

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  selectedDateRange: string;
  setSelectedDateRange: (range: string) => void;
  tableFilters: TableFilters;
  setTableFilters: (filters: Partial<TableFilters>) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () =>
      set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      sidebarOpen: false,
      toggleSidebar: () =>
      set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      selectedDateRange: 'Last 30 Days',
      setSelectedDateRange: (range) => set({ selectedDateRange: range }),
      tableFilters: {
        search: '',
        status: 'All',
        region: 'All',
        page: 1
      },
      setTableFilters: (filters) =>
      set((state) => ({
        tableFilters: { ...state.tableFilters, ...filters }
      }))
    }),
    {
      name: 'teyzix-core-storage',
      partialize: (state) => ({ theme: state.theme }) // Only persist theme
    }
  )
);