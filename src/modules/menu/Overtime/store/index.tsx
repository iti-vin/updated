/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { create } from "zustand";
import { OvertimeItems, OvertimeItemsValue, suggestedOvertimeDate, SuggestedOvertimeItem } from "../models/response";
import { RequestData, RequestDataValues } from "../models/request";
import { TabNames } from "@shared/assets/enums/Modal";
import { SchedulesItems, SchedulesItemsValues } from "../../ChangeSchedule/assets/Types";
import { Employee, EmployeeValues } from "@shared/api/lookups/employee";

interface OvertimeStoreInterface {
  // Modals
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openAlert: string;
  setOpenAlert(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(dialog: string): void;
  setViewDetailsOpenDialog: (dialog: string, options?: { viewItems?: OvertimeItems; tab?: string }) => void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;
  otDate: { otDate: string; shiftSchedule: string; actualIn: string; actualOut: string };
  setOtDate(list: { otDate: string; shiftSchedule: string; actualIn: string; actualOut: string }): void;

  // Data
  viewItems: OvertimeItems;
  setViewItems(items: OvertimeItems): void;
  singleItem: OvertimeItems;
  setSingleItem(items: OvertimeItems): void;
  selectedRecords: OvertimeItems[];
  setSelectedRecords(rec: OvertimeItems[]): void;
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

  //--- Params
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;
  requestData: RequestData;
  setRequestData(request: RequestData): void;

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
  selectedFile: string;
  setSelectedFile: (file: string) => void;
  selectedOtDate: SuggestedOvertimeItem;
  setSelectedOtDate(date: SuggestedOvertimeItem): void;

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

  schedule: SchedulesItems;
  setSchedule: (schedule: SchedulesItems) => void;
  openSchedule: boolean;
  setOpenSchedule(value: boolean): void;
  selectedScheduleRecord: SchedulesItems[];
  setSelectedScheduleRecord: (selectedRecords: SchedulesItems[]) => void;

  docStatusIds: number[];
  setDocStatusIds: (status: number[]) => void;
}

export const useOvertimeStore = create<OvertimeStoreInterface>((set) => ({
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

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  otDate: { otDate: "", shiftSchedule: "", actualIn: "", actualOut: "" },
  setOtDate: (list: { otDate: string; shiftSchedule: string; actualIn: string; actualOut: string }) =>
    set({ otDate: list }),

  // Data
  viewItems: OvertimeItemsValue,
  setViewItems: (items: OvertimeItems) => set({ viewItems: items }),
  singleItem: OvertimeItemsValue,
  setSingleItem: (items: OvertimeItems) => set({ singleItem: items }),
  selectedRecords: [],
  setSelectedRecords: (rec: OvertimeItems[]) => set({ selectedRecords: rec }),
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

  //--- Params
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: { Page: 1, PageSize: 15 },
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),
  requestData: RequestDataValues,
  setRequestData: (data: RequestData) => set({ requestData: data }),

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
  selectedFile: "",
  setSelectedFile: (file) => set({ selectedFile: file }),
  selectedOtDate: suggestedOvertimeDate["items"][0],
  setSelectedOtDate: (date: SuggestedOvertimeItem) => set({ selectedOtDate: date }),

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

  selectedScheduleRecord: [],
  setSelectedScheduleRecord: (records: SchedulesItems[]) => set({ selectedScheduleRecord: records }),

  schedule: SchedulesItemsValues,
  setSchedule: (schedule: SchedulesItems) => set({ schedule: schedule }),

  openSchedule: false,
  setOpenSchedule: (value: boolean) => set({ openSchedule: value }),

  docStatusIds: [],
  setDocStatusIds: (docStatus: number[]) => set({ docStatusIds: docStatus }),
}));
