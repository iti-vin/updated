import { create } from "zustand";
import { Items } from "./models/response/cutOffPeriod";

interface IDashboard {
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  shiftWeek: (direction: "prev" | "next") => void;

  selectedMonth: string;
  selectedYear: string;
  setSelectedMonth: (month: string | null) => void;
  setSelectedYear: (year: string | null) => void;

  openDialog: string;
  setOpenDialog(dialog: string): void;
  openAlert: string;
  setOpenAlert(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(dialog: string): void;
  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  cutOffRecords: Items[];
  setCutOffRecords: (records: Items[]) => void;

  pagination: {
    total: number;
    pageSize: number;
    currentPage: number;
    recordsLength: number;
    time: string;
  };
  setPagination: (pagination: Partial<IDashboard["pagination"]>) => void;

  filterText: string;
  setFilterText: (text: string) => void;

  filterPeriod: string | null;
  setFilterPeriod: (period: string | null) => void;

  selectedCutOff: string | null;

  selectedRecords: Items[];
  setSelectedRecords: (records: Items[]) => void;

  selectedCutOffId: number | null;
  selectedCutOffLabel: string | null;

  setSelectedCutOff: (id: number, label: string, dateFrom?: string) => void;

  error: string | string[];
  setError(err: string | string[]): void;
}

export const useDashboardStore = create<IDashboard>((set) => ({
  currentDate: new Date(),

  setCurrentDate: (date: Date) => set({ currentDate: date }),

  shiftWeek: (direction: "prev" | "next") => {
    const weekDays = 7 * 1;
    set((state) => {
      const newDate = new Date(state.currentDate);
      newDate.setDate(state.currentDate.getDate() + (direction === "prev" ? -weekDays : weekDays));
      return { currentDate: newDate };
    });
  },

  selectedMonth: String(new Date().getMonth() + 1),
  selectedYear: String(new Date().getFullYear()),
  setSelectedMonth: (month) => set({ selectedMonth: month || "1" }),
  setSelectedYear: (year) => set({ selectedYear: year || String(new Date().getFullYear()) }),

  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  openAlert: "",
  setOpenAlert: (dialog: string) => set({ openAlert: dialog }),
  openConfirmation: "",
  setOpenConfirmation: (dialog: string) => set({ openConfirmation: dialog }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  cutOffRecords: [],
  setCutOffRecords: (records) =>
    set((state) => ({
      cutOffRecords: records,
      pagination: {
        ...state.pagination,
        total: Math.ceil(records.length / state.pagination.pageSize),
        recordsLength: records.length,
      },
    })),

  pagination: {
    total: 1,
    pageSize: 10,
    currentPage: 1,
    recordsLength: 0,
    time: "0.00",
  },

  setPagination: (pagination) =>
    set((state) => ({
      pagination: { ...state.pagination, ...pagination },
    })),

  filterText: "",
  setFilterText: (text) => set({ filterText: text }),

  filterPeriod: null,
  setFilterPeriod: (period) => set({ filterPeriod: period }),

  selectedCutOff: null,

  selectedRecords: [],
  setSelectedRecords: (records) => set({ selectedRecords: records }),

  selectedCutOffId: null,
  selectedCutOffLabel: null,

  setSelectedCutOff: (id, label, dateFrom) =>
    set((state) => {
      let selectedMonth = state.selectedMonth;
      let selectedYear = state.selectedYear;

      if (dateFrom) {
        const date = new Date(dateFrom);
        selectedMonth = String(date.getMonth() + 1);
        selectedYear = String(date.getFullYear());
      }

      return {
        selectedCutOffId: id,
        selectedCutOffLabel: label,
        selectedMonth,
        selectedYear,
      };
    }),

  error: "",
  setError: (err: string) => set({ error: err }),
}));
