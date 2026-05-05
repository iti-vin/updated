/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";
import { MissedLogItems, MissedLogItemsInitialValue } from "../models/response";
import { FilingRequestMLI, filingRequestMLValues } from "@shared/hooks/useForm/ML";
import { TabNames } from "@shared/assets/enums/Modal";
import { PageSortingState } from "@shared/assets/types/Global";
import { BranchItems, BranchItemsValues } from "@shared/api/lookups/branch";

interface SortingState {
  REQUEST: PageSortingState<MissedLogItems>;
  REVIEWAL: PageSortingState<MissedLogItems>;
  APPROVAL: PageSortingState<MissedLogItems>;
  FILINGS: PageSortingState<MissedLogItems>;
}

interface MissedLogStoreInterface {
  filedCounts: { [key: number]: number };
  setFiledCount: (panel: number, count: number) => void;
  //--- States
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
  showDrawer: boolean;
  setShowDrawer(drawer: boolean): void;

  dateFiled: string | null;
  setDateFiled(date: string | null): void;

  //--- Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;
  setViewDetailsOpenDialog: (dialog: string, options?: { viewItems?: MissedLogItems; tab?: string }) => void;

  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;
  openAlert: string;
  setOpenAlert(alert: string): void;

  //--- Data
  selectedRecords: MissedLogItems[];
  setSelectedRecords(data: MissedLogItems[]): void;
  viewItems: MissedLogItems;
  setViewItems(items: MissedLogItems): void;
  singleItem: MissedLogItems;
  setSingleItem(items: MissedLogItems): void;

  //--- Params
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  requestData: FilingRequestMLI;
  setRequestData(request: FilingRequestMLI): void;
  formData: FormData;
  setFormData(request: FormData): void;

  selectedFile: string;
  setSelectedFile: (file: string) => void;

  sorting: SortingState;

  setSorting: (pageKey: keyof SortingState, newValues: Partial<PageSortingState>) => void;

  employeeName: string;
  setEmployeeName: (name: string) => void;
  isOpenEmployeeName: boolean;
  setOpenEmployeeName: (modal: boolean) => void;

  processedBy: string;
  setprocessedBy: (name: string) => void;
  isOpenProcessedByName: boolean;
  setOpenProcessedByName: (modal: boolean) => void;

  branchCode: BranchItems[];
  setBranchCode: (item: BranchItems[]) => void;

  selectedBranchCode: BranchItems[];
  setSelectedBranchCode: (item: BranchItems[]) => void;

  isOpenBranchCode: boolean;
  setOpenBranchCode: (modal: boolean) => void;

  files: Record<string, File[]>;
  setFiles: (key: string, files: File[]) => void;
  clearFiles: (key: string) => void;

  mlPeriodFilter: [string | null, string | null];
  setMLPeriodFilter(date: [string | null, string | null]): void;

  formStatus: number[] | null;
  setFormStatus: (status: number[] | null) => void;

  isEditDiscarded: boolean;
  setIsEditDiscarded: (val: boolean) => void;

  reason: string;
  setReason: (reason: string) => void;

  isEditSubmitted: boolean;
  setIsEditSubmitted: (val: boolean) => void;
}

export const useMissedLogStore = create<MissedLogStoreInterface>((set) => ({
  filedCounts: {} as Record<number, number>,

  setFiledCount: (panel: number, count: number) =>
    set((state) => ({ filedCounts: { ...state.filedCounts, [panel]: count } })),
  //--- States

  viewDetailsActiveTab: TabNames.Overview,
  setViewDetailsActiveTab: (tab) => set({ viewDetailsActiveTab: tab }),
  activeTab: 0,
  setActiveTab: (tab: number) => set({ activeTab: tab }),
  loading: true,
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
  showDrawer: false,
  setShowDrawer: (drawer: boolean) => set({ showDrawer: drawer }),

  dateFiled: null,
  setDateFiled: (date: string | null) => set({ dateFiled: date }),

  // Modals
  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  openConfirmation: "",
  setOpenConfirmation: (confirm: string) => set({ openConfirmation: confirm }),
  openAlert: "",
  setOpenAlert: (alert: string) => set({ openAlert: alert }),
  setViewDetailsOpenDialog: (dialog, options) =>
    set((state) => ({
      openDialog: dialog,
      viewItems: options?.viewItems ?? state.viewItems,
      viewDetailsActiveTab: options?.tab ?? state.viewDetailsActiveTab,
    })),

  //--- Data
  selectedRecords: [],
  setSelectedRecords: (records: MissedLogItems[]) => set({ selectedRecords: records }),
  viewItems: MissedLogItemsInitialValue,
  setViewItems: (items: MissedLogItems) => set({ viewItems: items }),
  singleItem: MissedLogItemsInitialValue,
  setSingleItem: (items: MissedLogItems) => set({ singleItem: items }),

  //--- Params
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: { PageSize: 15 },
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  requestData: filingRequestMLValues,
  setRequestData: (request: FilingRequestMLI) => set({ requestData: request }),
  formData: new FormData(),
  setFormData: (request: FormData) => set({ formData: request }),
  selectedFile: "",
  setSelectedFile: (file) => set({ selectedFile: file }),

  sorting: {
    REQUEST: {
      sortBy: "",
      ascDesc: true,
      sortStatus: { columnAccessor: "", direction: "asc" },
    },
    REVIEWAL: {
      sortBy: "",
      ascDesc: true,
      sortStatus: { columnAccessor: "", direction: "asc" },
    },
    APPROVAL: {
      sortBy: "",
      ascDesc: true,
      sortStatus: { columnAccessor: "", direction: "asc" },
    },
    FILINGS: {
      sortBy: "",
      ascDesc: true,
      sortStatus: { columnAccessor: "", direction: "asc" },
    },
  },

  setSorting: (pageKey, newValues) =>
    set((state) => ({
      sorting: {
        ...state.sorting,
        [pageKey]: {
          ...state.sorting[pageKey],
          ...newValues,
        },
      },
    })),

  employeeName: "",
  setEmployeeName: (name: string) => set({ employeeName: name }),
  isOpenEmployeeName: false,
  setOpenEmployeeName: (modal: boolean) => set({ isOpenEmployeeName: modal }),

  processedBy: "",
  setprocessedBy: (name: string) => set({ processedBy: name }),
  isOpenProcessedByName: false,
  setOpenProcessedByName: (modal: boolean) => set({ isOpenProcessedByName: modal }),

  branchCode: [BranchItemsValues],
  setBranchCode: (item: BranchItems[]) => set({ branchCode: item }),

  selectedBranchCode: [BranchItemsValues],
  setSelectedBranchCode: (item: BranchItems[]) => set({ selectedBranchCode: item }),

  isOpenBranchCode: false,
  setOpenBranchCode: (modal: boolean) => set({ isOpenBranchCode: modal }),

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

  mlPeriodFilter: [null, null],
  setMLPeriodFilter: (date: [string | null, string | null]) => set({ mlPeriodFilter: date }),

  formStatus: null,
  setFormStatus: (status: number[] | null) => set({ formStatus: status }),

  isEditDiscarded: false,
  setIsEditDiscarded: (val) => set({ isEditDiscarded: val }),

  reason: "",
  setReason: (reason: string) => set({ reason: reason }),

  isEditSubmitted: false,
  setIsEditSubmitted: (val: boolean) => set({ isEditSubmitted: val }),
}));
