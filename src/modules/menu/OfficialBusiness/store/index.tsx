/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";
import { OfficialBusinessItems, OfficialBusinessItemsValues } from "../models/response";
import { FilingRequestOB, filingRequestOBValues } from "@shared/hooks/useForm/OB";
import { TabNames } from "@shared/assets/enums/Modal";
import { BranchItems, BranchItemsValues } from "@shared/api/lookups/branch";

interface OfficialBusinessStoreI {
  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;
  setViewDetailsOpenDialog: (dialog: string, options?: { viewItems?: OfficialBusinessItems; tab?: string }) => void;

  openAlert: string;
  setOpenAlert(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(dialog: string): void;
  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  // Data
  viewItems: OfficialBusinessItems;
  setViewItems(items: OfficialBusinessItems): void;
  singleItem: OfficialBusinessItems;
  setSingleItem(items: OfficialBusinessItems): void;
  selectedRecords: OfficialBusinessItems[];
  setSelectedRecords(rec: OfficialBusinessItems[]): void;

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
  resetAlert: () => void;

  // Maintenance Module
  branchId: string;
  setBranchId(id: string): void;
  branches: { id: string; name: string; code: string }[];
  setBranches(branch: { id: string; name: string; code: string }[]): void;
  locations: { id: number; name: string; code: string }[];
  setLocations(loc: { id: number; name: string; code: string }[]): void;

  //--- Params
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  requestData: FilingRequestOB;
  setRequestData(data: FilingRequestOB): void;
  formData: FormData;
  setFormData: (data: FormData) => void;
  selectedFile: string;
  setSelectedFile: (file: string) => void;

  employeeName: string;
  setEmployeeName: (name: string) => void;
  isOpenEmployeeName: boolean;
  setOpenEmployeeName: (modal: boolean) => void;

  processedBy: string;
  setprocessedBy: (name: string) => void;
  isOpenProcessedByName: boolean;
  setOpenProcessedByName: (modal: boolean) => void;

  files: Record<string, File[]>;
  setFiles: (key: string, files: File[]) => void;
  clearFiles: (key: string) => void;

  obPeriod: [string | null, string | null];
  setOBPeriod(date: [string | null, string | null]): void;

  obPeriodFilter: [string | null, string | null];
  setOBPeriodFilter(date: [string | null, string | null]): void;

  formStatus: number[] | null;
  setFormStatus: (status: number[] | null) => void;

  branchCode: BranchItems[];
  setBranchCode: (item: BranchItems[]) => void;

  selectedBranchCode: BranchItems[];
  setSelectedBranchCode: (item: BranchItems[]) => void;

  isOpenBranchCode: boolean;
  setOpenBranchCode: (modal: boolean) => void;

  isEditDiscarded: boolean;
  setIsEditDiscarded: (val: boolean) => void;

  isEditSubmitted: boolean;
  setIsEditSubmitted: (val: boolean) => void;
}

export const useOfficialBusinessStore = create<OfficialBusinessStoreI>((set) => ({
  // Modals
  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  setViewDetailsOpenDialog: (dialog, options) =>
    set((state) => ({
      openDialog: dialog,
      viewItems: options?.viewItems ?? state.viewItems,
      viewDetailsActiveTab: options?.tab ?? state.viewDetailsActiveTab,
    })),

  openAlert: "",
  setOpenAlert: (dialog: string) => set({ openAlert: dialog }),
  openConfirmation: "",
  setOpenConfirmation: (dialog: string) => set({ openConfirmation: dialog }),
  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  // Data
  viewItems: OfficialBusinessItemsValues,
  setViewItems: (items: OfficialBusinessItems) => set({ viewItems: items }),
  singleItem: OfficialBusinessItemsValues,
  setSingleItem: (items: OfficialBusinessItems) => set({ singleItem: items }),
  selectedRecords: [],
  setSelectedRecords: (rec: OfficialBusinessItems[]) => set({ selectedRecords: rec }),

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
  setError: (err: string | string[]) => set({ error: err }),
  warning: "",
  setWarning: (war: string) => set({ warning: war }),
  success: "",
  setSuccess: (suc: string) => set({ success: suc }),
  page: 1,
  setPage: (page: number) => set({ page: page }),
  resetAlert: () => set({ success: "", warning: "" }),

  // Maintenance Module
  branchId: "",
  setBranchId: (id: string) => set({ branchId: id }),
  branches: [],
  setBranches: (type: { id: string; name: string; code: string }[]) => set({ branches: type }),
  locations: [],
  setLocations: (option: { id: number; name: string; code: string }[]) => set({ locations: option }),

  //--- Params
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: { Page: 1, PageSize: 15 },
  setStoredPage: (pageObj) => set((state) => ({ storedPage: { ...state.storedPage, ...pageObj } })),

  requestData: filingRequestOBValues,
  setRequestData: (data: FilingRequestOB) => set({ requestData: data }),
  formData: new FormData(),
  setFormData: (data: FormData) => set({ formData: data }),
  selectedFile: "",
  setSelectedFile: (file) => set({ selectedFile: file }),

  employeeName: "",
  setEmployeeName: (name: string) => set({ employeeName: name }),
  isOpenEmployeeName: false,
  setOpenEmployeeName: (modal: boolean) => set({ isOpenEmployeeName: modal }),

  processedBy: "",
  setprocessedBy: (name: string) => set({ processedBy: name }),
  isOpenProcessedByName: false,
  setOpenProcessedByName: (modal: boolean) => set({ isOpenProcessedByName: modal }),

  files: {},
  setFiles: (key, files) =>
    set((state) => ({
      files: {
        ...state.files,
        [key]: files,
      },
    })),

  clearFiles: (key) =>
    set((state) => ({
      files: {
        ...state.files,
        [key]: [],
      },
    })),

  obPeriod: [null, null],
  setOBPeriod: (date: [string | null, string | null]) => set({ obPeriod: date }),

  obPeriodFilter: [null, null],
  setOBPeriodFilter: (date: [string | null, string | null]) => set({ obPeriodFilter: date }),

  formStatus: null,
  setFormStatus: (status: number[] | null) => set({ formStatus: status }),

  branchCode: [BranchItemsValues],
  setBranchCode: (item: BranchItems[]) => set({ branchCode: item }),

  selectedBranchCode: [BranchItemsValues],
  setSelectedBranchCode: (item: BranchItems[]) => set({ selectedBranchCode: item }),

  isOpenBranchCode: false,
  setOpenBranchCode: (modal: boolean) => set({ isOpenBranchCode: modal }),

  isEditDiscarded: false,
  setIsEditDiscarded: (val) => set({ isEditDiscarded: val }),

  isEditSubmitted: false,
  setIsEditSubmitted: (val: boolean) => set({ isEditSubmitted: val }),
}));
