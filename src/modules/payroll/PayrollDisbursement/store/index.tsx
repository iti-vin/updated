/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";
import { TabNames } from "@shared/assets/enums/Modal";
import { PayrollDisbursementItems, PayrollDisbursementItemsValues } from "../models/response/type";

interface PayrollDisbursementInterface {
  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openAlert: string;
  setOpenAlert(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(dialog: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  // Data
  viewItems: PayrollDisbursementItems;
  setViewItems(items: PayrollDisbursementItems): void;
  singleItem: PayrollDisbursementItems;
  setSingleItem(items: PayrollDisbursementItems): void;
  selectedRecords: PayrollDisbursementItems[];
  setSelectedRecords(rec: PayrollDisbursementItems[]): void;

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
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export const usePayrollDisbursementStore = create<PayrollDisbursementInterface>((set) => ({
  // Modals
  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  openAlert: "",
  setOpenAlert: (dialog: string) => set({ openAlert: dialog }),
  openConfirmation: "",
  setOpenConfirmation: (dialog: string) => set({ openConfirmation: dialog }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  // Data
  viewItems: PayrollDisbursementItemsValues,
  setViewItems: (items: PayrollDisbursementItems) => set({ viewItems: items }),
  singleItem: PayrollDisbursementItemsValues,
  setSingleItem: (items: PayrollDisbursementItems) => set({ singleItem: items }),
  selectedRecords: [],
  setSelectedRecords: (rec: PayrollDisbursementItems[]) => set({ selectedRecords: rec }),

  // States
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

  formData: new FormData(),
  setFormData: (data: FormData) => set({ formData: data }),
}));
