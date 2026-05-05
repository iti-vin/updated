import { create } from "zustand";

interface IPayslipStore {
  openDrawer: boolean;
  setOpenDrawer: (value: boolean) => void;

  cutoffRange: [string | null, string | null];
  initialCutoffRange: [string | null, string | null];
  setCutoffRange: (value: [string | null, string | null]) => void;
  resetCutoffRange: () => void;

  storedFilters: Record<string, any>;
  setStoredFilters: (filters: Record<string, any>) => void;

  refresh: boolean;
  setRefresh: (value: boolean) => void;

  openDialog: string;
  setOpenDialog(dialog: string): void;

  activeTab: string;
  setActiveTab: (tabKey: string) => void;
  loading: boolean;
  setLoading(load: boolean): void;
  time: string;
  setTime(time: string): void;
  page: number;
  setPage(page: number): void;

  removeStoredFilter(key: string): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;
  selectedId: number;
  setSelectedId(id: number): void;
}

export const usePayslipStore = create<IPayslipStore>((set, get) => ({
  selectedId: 0,
  setSelectedId: (id: number) => set({ selectedId: id }),
  activeTab: "",
  setActiveTab: (tab: string) => set({ activeTab: tab }),
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: [],
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),
  removeStoredFilter: (key: string) =>
    set((state) => {
      const updatedFilters = { ...state.storedFilters };
      delete updatedFilters[key];
      return { storedFilters: updatedFilters };
    }),
  page: 1,
  setPage: (page: number) => set({ page: page }),

  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  openDrawer: false,
  setOpenDrawer: (drawer: boolean) =>
    set({
      openDrawer: drawer,
    }),

  cutoffRange: [null, null],
  initialCutoffRange: [null, null],
  setCutoffRange: (value) => set({ cutoffRange: value }),
  resetCutoffRange: () => set({ cutoffRange: get().initialCutoffRange }),
}));
