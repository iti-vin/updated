/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";
import { CosItems } from "../models/response";
import { Items } from "../assets/Values";
import { SchedulesItems, SchedulesItemsValues } from "../assets/Types";
import { CosFormRequest, CosFormRequestValues } from "@shared/hooks/useForm/COS";
import { FilterFormProps, filterFormValues } from "../components/Filter/Form";
import { TabNames } from "@shared/assets/enums/Modal";
import { BatchStatus, PageSortingState } from "@shared/assets/types/Global";
import { BranchItems, BranchItemsValues } from "@shared/api/lookups/branch";
import { DATE_RANGE_TAB, DateRangeTabKey } from "../components/Filter/Drawer";

interface SortingState {
  REQUEST: PageSortingState<CosItems>;
  REVIEWAL: PageSortingState<CosItems>;
  APPROVAL: PageSortingState<CosItems>;
  FILINGS: PageSortingState<CosItems>;
}

interface CosInterface {
  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openAlert: string;
  setOpenAlert(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(dialog: string): void;
  setViewDetailsOpenDialog: (dialog: string, options?: { viewItems?: CosItems; tab?: string }) => void;
  isOpenEndorse: boolean;
  setOpenEndorse(modal: boolean): void;
  isOpenApprove: boolean;
  setOpenApprove(modal: boolean): void;
  isOpenAlertOnBehalf: boolean;
  setOpenAlertOnBehalf(modal: boolean): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  isOpenRestDayEdit: boolean;
  setOpenRestDayEdit(modal: boolean): void;

  // Data
  viewItems: CosItems;
  setViewItems(items: CosItems): void;
  singleItem: CosItems;
  setSingleItem(items: CosItems): void;
  selectedRecords: CosItems[];
  setSelectedRecords(rec: CosItems[]): void;

  // States
  activeTab: number;
  setActiveTab(tab: number): void;
  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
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
  batchCount: number;
  setBatchCount(count: number): void;

  viewDetailsActiveTab: string;
  setViewDetailsActiveTab: (tab: string) => void;

  //--- Params
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  removeStoredFilter: (key: string) => void;
  removeDocStatusId: (id: string) => void;

  openFile: boolean;
  setOpenFile(dialog: boolean): void;

  showRestDayModal: boolean;
  setShowRestDayModal(dialog: boolean): void;
  isRestDayChecked: boolean;
  setIsRestDayChecked(dialog: boolean): void;
  isRestDayFieldFn?: (value: boolean) => void;
  setIsRestDayFieldFn: (fn: (value: boolean) => void) => void;

  errorNotif: string | string[] | null;
  setErrorNotif: (err: string | string[] | null) => void;
  clearError: () => void;
  resetNewFormFn?: () => void;
  setResetNewFormFn: (fn: () => void) => void;
  dataFilter: FilterFormProps;
  setDataFilter(data: FilterFormProps): void;
  originalRecord: CosItems | null;
  setOriginalRecord: (record: CosItems | null) => void;

  requestData: CosFormRequest;
  setRequestData(request: CosFormRequest): void;
  formData: FormData;
  setFormData(request: FormData): void;

  selectedScheduleRecord: SchedulesItems[];
  setSelectedScheduleRecord: (selectedRecords: SchedulesItems[]) => void;

  schedule: SchedulesItems;
  setSchedule: (schedule: SchedulesItems) => void;

  openSchedule: boolean;
  setOpenSchedule(value: boolean): void;
  restDayRange: [string | null, string | null];
  setRestDayRange: (range: [string | null, string | null]) => void;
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

  files: Record<string, File[]>;
  setFiles: (key: string, files: File[]) => void;

  cosPeriod: [string | null, string | null];
  setCOSPeriod(date: [string | null, string | null]): void;

  cosPeriodFilter: [string | null, string | null];
  setCOSPeriodFilter(date: [string | null, string | null]): void;

  clearFiles: (key: string) => void;

  branchCode: BranchItems[];
  setBranchCode: (item: BranchItems[]) => void;

  selectedBranchCode: BranchItems[];
  setSelectedBranchCode: (item: BranchItems[]) => void;

  isOpenBranchCode: boolean;
  setOpenBranchCode: (modal: boolean) => void;

  formStatus: number[] | null;
  setFormStatus: (status: number[] | null) => void;

  reason: string;
  setReason: (reason: string) => void;

  requestedSchedule: {
    timeIn: string;
    timeOut: string;
  };

  setRequestedSchedule: (schedule: { timeIn: string; timeOut: string }) => void;

  successCount: number;
  warningCount: number;
  setSuccessCount: (count: number) => void;
  setWarningCount: (count: number) => void;

  batchSuccessCount: number;
  batchFailedCount: number;

  batchStatus: BatchStatus;
  setBatchStatus: (batchStatus: BatchStatus) => void;

  isEditDiscarded: boolean;
  setIsEditDiscarded: (val: boolean) => void;

  isEditSubmitted: boolean;
  setIsEditSubmitted: (val: boolean) => void;

  docStatusIds: number[];
  setDocStatusIds: (status: number[]) => void;

  filterActiveTab: DateRangeTabKey;
  setFilterActiveTab: (tab: DateRangeTabKey) => void;
}

export const useChangeOfScheduleStore = create<CosInterface>((set) => ({
  restDayRange: [null, null],
  setRestDayRange: (range) => set({ restDayRange: range }),
  batchCount: 0,
  setBatchCount: (count) => set({ batchCount: count }),
  originalRecord: null,
  setOriginalRecord: (record) => set({ originalRecord: record }),

  dataFilter: filterFormValues,
  setDataFilter: (data: FilterFormProps) => set({ dataFilter: data }),

  resetNewFormFn: undefined,
  setResetNewFormFn: (fn: () => void) => set({ resetNewFormFn: fn }),
  errorNotif: null,
  setErrorNotif: (err) => set({ errorNotif: err }),
  clearError: () => set({ errorNotif: null }),

  showRestDayModal: false,
  setShowRestDayModal: (dialog: boolean) => set({ showRestDayModal: dialog }),
  isRestDayChecked: false,
  setIsRestDayChecked: (dialog: boolean) => set({ isRestDayChecked: dialog }),
  isRestDayFieldFn: undefined,
  setIsRestDayFieldFn: (fn: (value: boolean) => void) => set({ isRestDayFieldFn: fn }),

  openFile: false,
  setOpenFile: (dialog: boolean) => set({ openFile: dialog }),
  // Modals

  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  openAlert: "",
  setOpenAlert: (dialog: string) => set({ openAlert: dialog }),
  openConfirmation: "",
  setOpenConfirmation: (dialog: string) => set({ openConfirmation: dialog }),
  isOpenEndorse: false,
  setOpenEndorse: (modal: boolean) => set({ isOpenEndorse: modal }),
  isOpenApprove: false,
  setOpenApprove: (modal: boolean) => set({ isOpenApprove: modal }),
  isOpenAlertOnBehalf: false,
  setOpenAlertOnBehalf: (modal: boolean) => set({ isOpenAlertOnBehalf: modal }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  setViewDetailsOpenDialog: (dialog, options) =>
    set((state) => ({
      openDialog: dialog,
      viewItems: options?.viewItems ?? state.viewItems,
      viewDetailsActiveTab: options?.tab ?? state.viewDetailsActiveTab,
    })),

  // Data
  viewItems: Items,
  setViewItems: (items: CosItems) => set({ viewItems: items }),
  singleItem: Items,
  setSingleItem: (items: CosItems) => set({ singleItem: items }),
  selectedRecords: [],
  setSelectedRecords: (rec: CosItems[]) => set({ selectedRecords: rec }),

  // States
  activeTab: 0,
  setActiveTab: (tab: number) => set({ activeTab: tab }),
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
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
  viewDetailsActiveTab: TabNames.Overview,
  setViewDetailsActiveTab: (tab) => set({ viewDetailsActiveTab: tab }),

  //--- Params
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: { PageSize: 15 },
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  removeStoredFilter: (key: string) =>
    set((state) => {
      const updatedFilters = { ...state.storedFilters };
      delete updatedFilters[key];
      return { storedFilters: updatedFilters };
    }),
  removeDocStatusId: (id: string) =>
    set((state) => {
      const newStatus = (state.storedFilters.DocStatusIds || []).filter((v: string) => v !== id);
      return {
        storedFilters: {
          ...state.storedFilters,
          DocStatusIds: newStatus.length > 0 ? newStatus : undefined,
        },
      };
    }),
  requestData: CosFormRequestValues,
  setRequestData: (request: CosFormRequest) => set({ requestData: request }),
  formData: new FormData(),
  setFormData: (request: FormData) => set({ formData: request }),

  selectedScheduleRecord: [],
  setSelectedScheduleRecord: (records: SchedulesItems[]) => set({ selectedScheduleRecord: records }),

  schedule: SchedulesItemsValues,
  setSchedule: (schedule: SchedulesItems) => set({ schedule: schedule }),

  openSchedule: false,
  setOpenSchedule: (value: boolean) => set({ openSchedule: value }),
  isOpenRestDayEdit: false,
  setOpenRestDayEdit: (modal: boolean) => set({ isOpenRestDayEdit: modal }),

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

  files: {},
  setFiles: (key, files) =>
    set((state) => ({
      files: {
        ...state.files,
        [key]: files,
      },
    })),

  cosPeriod: [null, null],
  setCOSPeriod: (date: [string | null, string | null]) => set({ cosPeriod: date }),

  cosPeriodFilter: [null, null],
  setCOSPeriodFilter: (date: [string | null, string | null]) => set({ cosPeriodFilter: date }),

  clearFiles: (key) =>
    set((state) => ({
      files: {
        ...state.files,
        [key]: [],
      },
    })),

  branchCode: [BranchItemsValues],
  setBranchCode: (item: BranchItems[]) => set({ branchCode: item }),

  selectedBranchCode: [BranchItemsValues],
  setSelectedBranchCode: (item: BranchItems[]) => set({ selectedBranchCode: item }),

  isOpenBranchCode: false,
  setOpenBranchCode: (modal: boolean) => set({ isOpenBranchCode: modal }),

  formStatus: null,
  setFormStatus: (status: number[] | null) => set({ formStatus: status }),

  reason: "",
  setReason: (reason: string) => set({ reason: reason }),

  requestedSchedule: { timeIn: "", timeOut: "" },
  setRequestedSchedule: (requestedSchedule: { timeIn: string; timeOut: string }) =>
    set({ requestedSchedule: requestedSchedule }),

  successCount: 0,
  warningCount: 0,
  setSuccessCount: (count) => set({ successCount: count }),
  setWarningCount: (count) => set({ warningCount: count }),

  batchSuccessCount: 0,
  batchFailedCount: 0,

  batchStatus: BatchStatus.Success,
  setBatchStatus: (batchStatus: BatchStatus) => set({ batchStatus: batchStatus }),

  isEditDiscarded: false,
  setIsEditDiscarded: (val) => set({ isEditDiscarded: val }),

  isEditSubmitted: false,
  setIsEditSubmitted: (val: boolean) => set({ isEditSubmitted: val }),

  docStatusIds: [],
  setDocStatusIds: (docStatus: number[]) => set({ docStatusIds: docStatus }),

  filterActiveTab: DATE_RANGE_TAB.COS,
  setFilterActiveTab: (tab: DateRangeTabKey) => set({ filterActiveTab: tab }),
}));
