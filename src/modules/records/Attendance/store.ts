/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";
import { IWorkDate } from "./models/response/attendance.types";
interface IDateRange {
  dateTo: string;
  dateFrom: string;
}
interface IAttendance {
  selectedWorkDate: IWorkDate | null;
  setSelectedWorkDate: (date: IWorkDate | null) => void;
  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;

  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  shiftDays: (days: number) => void;

  dateRange: IDateRange;
  setDateRange: (range: IDateRange) => void;
}

export const useAttendanceStore = create<IAttendance>((set) => ({
  dateRange: { dateFrom: "", dateTo: "" },

  setDateRange: (range) => set({ dateRange: range }),
  currentDate: new Date(),
  setCurrentDate: (date: Date) => set({ currentDate: date }),

  shiftDays: (days: number) =>
    set((state) => {
      const newDate = new Date(state.currentDate);
      newDate.setDate(state.currentDate.getDate() + days);
      return { currentDate: newDate };
    }),

  selectedWorkDate: null,
  setSelectedWorkDate: (date) => set({ selectedWorkDate: date }),

  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),

  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
}));
