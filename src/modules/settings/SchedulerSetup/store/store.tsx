import { create } from "zustand";
import { SchedulerSetupValues } from "../assets/Values";
import { SchedulerSetupItems } from "../models/response/schedulerSetup";
import { SchedulerSetUpForm } from "@shared/hooks/useForm/SchedulerSetup";
import { Employee } from "@shared/api/lookups/employee";

interface StoreProps {
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;
  openAlert: string;
  setOpenAlert(alert: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  viewItems: SchedulerSetupItems;
  setViewItems(items: SchedulerSetupItems): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;

  page: number;
  setPage(page: number): void;

  schedulerSetupData: SchedulerSetUpForm;
  setSchedulerSetupData(request: SchedulerSetUpForm): void;

  error: string | string[];
  setError(err: string | string[]): void;

  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  filterDrawer: boolean;
  setFilterDrawer(filterDrawer: boolean): void;

  triggerView: boolean;
  setTriggerView(filterDrawer: boolean): void;

  openBatchEditModal: boolean;
  setOpenBatchEditModal(openBatchEditModal: boolean): void;

  selectedLookUp: string;
  setSelectedLookUp(selectedLookUp: string): void;

  selectedEmployees: Employee[];
  setSelectedEmployees(selectedEmployees: Employee[]): void;
}

export const useSchedulerSetupStore = create<StoreProps>((set) => ({
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),

  viewItems: SchedulerSetupValues,
  setViewItems: (items: SchedulerSetupItems) => set({ viewItems: items }),

  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),
  openConfirmation: "",
  setOpenConfirmation: (confirm: string) => set({ openConfirmation: confirm }),
  openAlert: "",
  setOpenAlert: (alert: string) => set({ openAlert: alert }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  page: 1,
  setPage: (page: number) => set({ page: page }),

  schedulerSetupData: SchedulerSetupValues,
  setSchedulerSetupData: (schedulerSetupData: SchedulerSetUpForm) => set({ schedulerSetupData: schedulerSetupData }),

  error: "",
  setError: (err: string | string[]) => set({ error: err }),

  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: {},
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  filterDrawer: false,
  setFilterDrawer: (filterDrawer: boolean) => set({ filterDrawer: filterDrawer }),

  triggerView: false,
  setTriggerView: (triggerView: boolean) => set({ triggerView: triggerView }),

  openBatchEditModal: false,
  setOpenBatchEditModal: (openBatchEditModal: boolean) => set({ openBatchEditModal: openBatchEditModal }),

  selectedLookUp: "",
  setSelectedLookUp: (selectedLookUp: string) => set({ selectedLookUp: selectedLookUp }),

  selectedEmployees: [],
  setSelectedEmployees: (selectedEmployees: Employee[]) => set({ selectedEmployees: selectedEmployees }),
}));
