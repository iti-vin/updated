/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";
import { CTOItems, CTOItemsValues } from "../models/response";
import { CTORequest, ctoRequestValues } from "@shared/hooks/useForm/CTO";
import { TabNames } from "@shared/assets/enums/Modal";
import { Employee, EmployeeValues } from "@shared/api/lookups/employee";

interface CTOInterface {
  twoDate: [string | null, string | null];
  setTwoDate(date: [string | null, string | null]): void;
  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;
  setViewDetailsOpenDialog: (dialog: string, options?: { viewItems?: CTOItems; tab?: string }) => void;
  openAlert: string;
  setOpenAlert(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(dialog: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  // Data
  viewItems: CTOItems;
  setViewItems(items: CTOItems): void;
  singleItem: CTOItems;
  setSingleItem(items: CTOItems): void;
  selectedRecords: any[];
  setSelectedRecords(rec: any[]): void;
  employee: { id: number; name: string };
  setEmployee(employee: { id: number; name: string }): void;
  selectedEmployee: Employee[];
  setSelectedEmployee: (employee: Employee[]) => void;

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

  lookUpPage: number;
  setLookUpPage(lookUpPage: number): void;

  lookUpPageSize: number;
  setLookUpPageSize(lookUpPageSize: number): void;

  //--- Params
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  requestData: CTORequest;
  setRequestData(data: CTORequest): void;
  formData: FormData;
  setFormData(request: FormData): void;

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
  filedCounts: {
    [key: number]: number;
  };
  setFiledCount: (panel: number, count: number) => void;
  selectedFile: string;
  setSelectedFile: (file: string) => void;

  files: Record<string, File[]>;
  setFiles: (key: string, files: File[]) => void;
  clearFiles: (key: string) => void;

  employeeName: string;
  setEmployeeName: (name: string) => void;
  isOpenEmployeeName: boolean;
  setOpenEmployeeName: (modal: boolean) => void;

  processedBy: string;
  setprocessedBy: (name: string) => void;
  isOpenProcessedByName: boolean;
  setOpenProcessedByName: (modal: boolean) => void;

  docStatusIds: number[];
  setDocStatusIds: (status: number[]) => void;

  trigger: boolean;
  setTrigger: (trigger: boolean) => void;

  viewTrigger: boolean;
  setViewTrigger: (viewTrigger: boolean) => void;

  branchIds: number[];
  setBranchIds(branch: number[]): void;

  totalCredits: number;
  setTotalCredits(totalCredits: number): void;

  reason: string;
  setReason(reason: string): void;
}

export const useCTOStore = create<CTOInterface>((set) => ({
  twoDate: [null, null],
  setTwoDate: (date: [string | null, string | null]) => set({ twoDate: date }),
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
  setViewDetailsOpenDialog: (dialog, options) =>
    set((state) => ({
      openDialog: dialog,
      viewItems: options?.viewItems ?? state.viewItems,
      viewDetailsActiveTab: options?.tab ?? state.viewDetailsActiveTab,
    })),

  reason: "",
  setReason: (reason: string) => set({ reason }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  docStatusIds: [],
  setDocStatusIds: (docStatus: number[]) => set({ docStatusIds: docStatus }),

  totalCredits: 0,
  setTotalCredits: (totalCredits: number) => set({ totalCredits }),

  trigger: false,
  setTrigger: (trigger: boolean) => set({ trigger }),

  viewTrigger: false,
  setViewTrigger: (viewTrigger: boolean) => set({ viewTrigger }),

  branchIds: [],
  setBranchIds: (branch: number[]) => set({ branchIds: branch }),

  // Data
  viewItems: CTOItemsValues,
  setViewItems: (items: CTOItems) => set({ viewItems: items }),
  singleItem: CTOItemsValues,
  setSingleItem: (items: CTOItems) => set({ singleItem: items }),
  selectedRecords: [],
  setSelectedRecords: (rec: any[]) => set({ selectedRecords: rec }),
  employee: { id: 0, name: "" },
  setEmployee: (employee: { id: number; name: string }) => set({ employee: employee }),
  selectedEmployee: [EmployeeValues],
  setSelectedEmployee: (employee: Employee[]) => set({ selectedEmployee: employee }),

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

  lookUpPage: 1,
  setLookUpPage: (lookUpPage: number) => set({ lookUpPage }),

  lookUpPageSize: 15,
  setLookUpPageSize: (lookUpPageSize: number) => set({ lookUpPageSize }),

  //--- Params
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: [],
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  requestData: ctoRequestValues,
  setRequestData: (requestData: CTORequest) => set({ requestData: requestData }),
  formData: new FormData(),
  setFormData: (request: FormData) => set({ formData: request }),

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
  selectedFile: "",
  setSelectedFile: (file) => set({ selectedFile: file }),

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

  employeeName: "",
  setEmployeeName: (name: string) => set({ employeeName: name }),
  isOpenEmployeeName: false,
  setOpenEmployeeName: (modal: boolean) => set({ isOpenEmployeeName: modal }),

  processedBy: "",
  setprocessedBy: (name: string) => set({ processedBy: name }),
  isOpenProcessedByName: false,
  setOpenProcessedByName: (modal: boolean) => set({ isOpenProcessedByName: modal }),
}));
