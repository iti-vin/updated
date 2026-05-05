/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";
import { TabNames } from "@shared/assets/enums/Modal";
import { ProcessTkItems, ProcessTkItemsValues } from "../models/response";
import { NewRecordProcessTk, NewRecordProcessTkValues } from "@shared/hooks/useForm/ProcessTk";

interface ProcessTimekeepingProps {
  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openAlert: string;
  setOpenAlert(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(dialog: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;
  otDate: { otDate: string; shiftSchedule: string; actualIn: string; actualOut: string };
  setOtDate(list: { otDate: string; shiftSchedule: string; actualIn: string; actualOut: string }): void;

  // Data
  viewItems: ProcessTkItems;
  setViewItems(items: ProcessTkItems): void;
  singleItem: ProcessTkItems;
  setSingleItem(items: ProcessTkItems): void;
  selectedRecords: ProcessTkItems[];
  setSelectedRecords(rec: ProcessTkItems[]): void;
  employee: { id: number; name: string };
  setEmployee(employee: { id: number; name: string }): void;

  // States
  viewDetailsActiveTab: string;
  setViewDetailsActiveTab: (tab: string) => void;
  activeTab: number;
  setActiveTab(tab: number): void;
  loading: boolean;
  setLoading(load: boolean): void;
  time: string;
  setTime(time: string): void;
  error: string | string[];
  setError(err: string | string[]): void;
  warning: string;
  setWarning(war: string): void;
  success: string;
  setSuccess(suc: string): void;
  page: number;
  setPage(page: number): void;

  //--- Params
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;
  requestData: NewRecordProcessTk;
  setRequestData(data: NewRecordProcessTk): void;

  formData: FormData;
  setFormData: (data: FormData) => void;

  schedules: {
    id: string;
    name: string;
    date: string;
    timeIn: string;
    timeOut: string;
    breakIn: string;
    breakOut: string;
  }[];
  setSchedules(
    schedules: {
      id: string;
      name: string;
      date: string;
      timeIn: string;
      timeOut: string;
      breakIn: string;
      breakOut: string;
    }[]
  ): void;
  filedCounts: { [key: number]: number };
  setFiledCount: (panel: number, count: number) => void;
  checkedDetailed: boolean;
  setCheckedDetailed(radio: boolean): void;
  checkedSummary: boolean;
  setCheckedSummary(radio: boolean): void;
  selectedDetailedOption: string;
  setSelectedDetailedOption(value: string): void;
}

export const useProcessTkStore = create<ProcessTimekeepingProps>((set) => ({
  filedCounts: {} as Record<number, number>,

  setFiledCount: (panel: number, count: number) =>
    set((state) => ({
      filedCounts: {
        ...state.filedCounts,
        [panel]: count,
      },
    })),

  // Modals
  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  openAlert: "",
  setOpenAlert: (dialog: string) => set({ openAlert: dialog }),
  openConfirmation: "",
  setOpenConfirmation: (dialog: string) => set({ openConfirmation: dialog }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  otDate: { otDate: "", shiftSchedule: "", actualIn: "", actualOut: "" },
  setOtDate: (list: { otDate: string; shiftSchedule: string; actualIn: string; actualOut: string }) =>
    set({ otDate: list }),

  // Data
  viewItems: ProcessTkItemsValues,
  setViewItems: (items: ProcessTkItems) => set({ viewItems: items }),
  singleItem: ProcessTkItemsValues,
  setSingleItem: (items: ProcessTkItems) => set({ singleItem: items }),
  selectedRecords: [],
  setSelectedRecords: (rec: ProcessTkItems[]) => set({ selectedRecords: rec }),
  employee: { id: 0, name: "" },
  setEmployee: (employee: { id: number; name: string }) => set({ employee: employee }),

  viewDetailsActiveTab: TabNames.Overview,
  setViewDetailsActiveTab: (tab) => set({ viewDetailsActiveTab: tab }),
  activeTab: 0,
  setActiveTab: (tab: number) => set({ activeTab: tab }),
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),
  error: "",
  setError: (err: string) => set({ error: err }),
  warning: "",
  setWarning: (war: string) => set({ warning: war }),
  success: "",
  setSuccess: (suc: string) => set({ success: suc }),
  page: 1,
  setPage: (page: number) => set({ page: page }),

  //--- Params
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: [],
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),
  requestData: NewRecordProcessTkValues,
  setRequestData: (data: NewRecordProcessTk) => set({ requestData: data }),

  formData: new FormData(),
  setFormData: (data: FormData) => set({ formData: data }),
  schedules: [],
  setSchedules: (
    schedules: {
      id: string;
      name: string;
      date: string;
      timeIn: string;
      timeOut: string;
      breakIn: string;
      breakOut: string;
    }[]
  ) => set({ schedules: schedules }),

  selectedDetailedOption: "",
  setSelectedDetailedOption: (value: string) => set({ selectedDetailedOption: value }),
  checkedDetailed: false,

  setCheckedDetailed: (b: boolean) =>
    set(() => ({
      checkedDetailed: b,
      checkedSummary: !b,
    })),

  checkedSummary: false,

  setCheckedSummary: (radio: boolean) =>
    set((state) => ({
      checkedSummary: radio,
      checkedDetailed: !radio,
      selectedDetailedOption: radio ? "" : state.selectedDetailedOption,
    })),
}));
