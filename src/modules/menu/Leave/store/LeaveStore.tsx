import { create } from "zustand";
import { LeaveItemsValues } from "../assets/Values";

import { ComponentType } from "react";
import { LeaveBalanceItems } from "@/modules/main/Dashboard/models/response";
import { TabNames } from "@shared/assets/enums/Modal";
import { LeaveItems } from "../assets/Types";
import { RequestData, RequestDataValues } from "../models/request";

type FilterState = Record<string, any>;
export interface ILeaveBalancesItemWithIcon extends LeaveBalanceItems {
  icon: ComponentType<any> | null;
}

interface LeaveProps {
  availableCredits: number;
  setAvailableCredits: (credits: number) => void;
  selectedLeave: ILeaveBalancesItemWithIcon | null;
  setSelectedLeave: (leave: ILeaveBalancesItemWithIcon | null) => void;
  activeTab: number;
  setActiveTab(tab: number): void;
  viewDetailsActiveTab: string;
  setViewDetailsActiveTab: (tab: string) => void;

  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;
  setViewDetailsOpenDialog: (dialog: string, options?: { viewItems?: LeaveItems; tab?: string }) => void;
  openAlert: string;
  setOpenAlert(alert: string): void;
  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;

  leaveType: { id: number; name: string; code: string }[];
  setLeaveType(type: { id: number; name: string; code: string }[]): void;
  leaveOption: { id: number; name: string; type: string; amount: string }[];
  setLeaveOption(type: { id: number; name: string; type: string; amount: string }[]): void;

  requestData: RequestData;
  setRequestData(data: RequestData): void;
  formData: FormData;
  setFormData(data: FormData): void;
  branchData: { name: string; id: number };
  setBranchData(data: { name: string; id: number }): void;

  selectedBranches: { name: string; id: number }[];
  setSelectedBranches(branches: { name: string; id: number }[]): void;
  selectedDocStatus: { name: string; id: number }[];
  setSelectedDocStatus(docStatus: { name: string; id: number }[]): void;

  time: string;
  setTime(time: string): void;

  viewItems: LeaveItems;
  setViewItems(items: LeaveItems): void;

  singleItem: LeaveItems;
  setSingleItem(items: LeaveItems): void;

  year: string;
  setYear(year: string): void;

  leaveParameter: { name: string; id: number; code: string };
  setLeaveParameter(leaveParameter: { name: string; id: number; code: string }): void;

  dateFiled: [Date | null, Date | null];
  setDateFiled(newValue: [Date | null, Date | null]): void;

  selectedRecords: LeaveItems[];
  setSelectedRecords(data: LeaveItems[]): void;

  error: string | string[];
  setError(err: string | string[]): void;
  warning: string;
  setWarning(war: string): void;
  success: string;
  setSuccess(suc: string): void;
  page: number;
  setPage(page: number): void;

  loading: boolean;
  setLoading(load: boolean): void;

  storedFilters: FilterState;
  setStoredFilters(filters: FilterState): void;

  storedPage: FilterState;
  setStoredPage(page: FilterState): void;

  twoDate: [string | null, string | null];
  setTwoDate(date: [string | null, string | null]): void;
  status: number[];
  setStatus(status: number[]): void;

  dataFilter: FilterFormValues;
  setDataFilter(data: FilterFormValues): void;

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
  branchIds: number[];
  setBranchIds(branch: number[]): void;
  leaveParameterIds: number[];
  setLeaveParameterIds: (status: number[]) => void;

  triggerRender: boolean;
  setTriggerRender: (triggerRender: boolean) => void;
}

const useLeaveStore = create<LeaveProps>((set) => ({
  availableCredits: 0,
  setAvailableCredits: (credits: number) => set({ availableCredits: credits }),

  selectedLeave: null,
  setSelectedLeave: (leave) => set({ selectedLeave: leave }),
  filedCounts: {} as Record<number, number>,
  setFiledCount: (panel: number, count: number) =>
    set((state) => ({
      filedCounts: {
        ...state.filedCounts,
        [panel]: count,
      },
    })),
  activeTab: 0,
  setActiveTab: (tab: number) => set({ activeTab: tab }),
  viewDetailsActiveTab: TabNames.Overview,
  setViewDetailsActiveTab: (tab) => set({ viewDetailsActiveTab: tab }),

  // Modals
  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  openAlert: "",
  setOpenAlert: (alert: string) => set({ openAlert: alert }),
  openConfirmation: "",
  setOpenConfirmation: (confi: string) => set({ openConfirmation: confi }),
  setViewDetailsOpenDialog: (dialog, options) =>
    set((state) => ({
      openDialog: dialog,
      viewItems: options?.viewItems ?? state.viewItems,
      viewDetailsActiveTab: options?.tab ?? state.viewDetailsActiveTab,
    })),

  leaveType: [],
  setLeaveType: (type: { id: number; name: string; code: string }[]) => set({ leaveType: type }),
  leaveOption: [],
  setLeaveOption: (option: { id: number; name: string; type: string; amount: string }[]) =>
    set({ leaveOption: option }),

  requestData: RequestDataValues,
  setRequestData: (data: RequestData) => set({ requestData: data }),
  formData: new FormData(),
  setFormData: (form: FormData) => set({ formData: form }),
  branchData: { name: "", id: 0 },
  setBranchData: (data: { name: string; id: number }) => set({ branchData: data }),
  selectedBranches: [],
  setSelectedBranches: (branches: { name: string; id: 0 }[]) => set({ selectedBranches: branches }),
  selectedDocStatus: [],
  setSelectedDocStatus: (docStatus: { name: string; id: 0 }[]) => set({ selectedDocStatus: docStatus }),

  time: "",
  setTime: (time: string) => set({ time: time }),

  viewItems: LeaveItemsValues,
  setViewItems: (items: LeaveItems) => set({ viewItems: items }),

  singleItem: LeaveItemsValues,
  setSingleItem: (items: LeaveItems) => set({ singleItem: items }),

  year: new Date().getFullYear().toString(),
  setYear: (year: string) => set({ year: year }),

  leaveParameter: { name: "", id: 0, code: "" },
  setLeaveParameter: (param: { name: string; id: number; code: string }) => set({ leaveParameter: param }),
  dateFiled: [new Date()!, new Date()!],
  setDateFiled: (newValue: [Date | null, Date | null]) => set({ dateFiled: newValue }),
  selectedRecords: [],
  setSelectedRecords: (records: LeaveItems[]) => set({ selectedRecords: records }),

  triggerRender: false,
  setTriggerRender: (triggerRender: boolean) => set({ triggerRender }),

  error: "",
  setError: (err: string) => set({ error: err }),
  warning: "",
  setWarning: (war: string) => set({ warning: war }),
  success: "",
  setSuccess: (suc: string) => set({ success: suc }),
  page: 1,
  setPage: (page: number) => set({ page: page }),

  loading: true,
  setLoading: (load: boolean) => set({ loading: load }),

  storedFilters: {},
  setStoredFilters: (filter: FilterState) => set({ storedFilters: filter }),
  storedPage: {},
  setStoredPage: (page: FilterState) => set({ storedPage: page }),

  twoDate: [null, null],
  setTwoDate: (date: [string | null, string | null]) => set({ twoDate: date }),
  status: [],
  setStatus: (status: number[]) => set({ status: status }),

  dataFilter: {
    DocumentNo: null,
    LeaveType: null,
    DateField: null,
    DateFrom: null,
    DateTo: null,
    LeaveParameter: null,
  },
  setDataFilter: (data: FilterFormValues) => set({ dataFilter: data }),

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

  docStatusIds: [],
  setDocStatusIds: (docStatus: number[]) => set({ docStatusIds: docStatus }),
  branchIds: [],
  setBranchIds: (branch: number[]) => set({ branchIds: branch }),
  leaveParameterIds: [],
  setLeaveParameterIds: (leaveParameter: number[]) => set({ leaveParameterIds: leaveParameter }),
}));

export default useLeaveStore;

type FilterFormValues = {
  DocumentNo: string | null;
  LeaveType: string | null;
  DateField: string | null;
  DateFrom: string | null;
  DateTo: string | null;
  LeaveParameter: string | null;
};
