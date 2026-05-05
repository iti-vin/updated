import { create } from "zustand";
import { PayrollItemsValues, PayrollParameterItemsValues } from "../assets/Values";
import { PayrollItems, PayrollParameterItems } from "../models/response/payrollParameterModel";
import { PayrollParameterForm, payrollParameter } from "@shared/hooks/useForm/PayrollParameter";
import { TabNames } from "@shared/assets/enums/Modal";

interface PayrollParameterStoreProps {
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;
  openAlert: string;
  setOpenAlert(alert: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  viewItems: PayrollParameterItems;
  setViewItems(items: PayrollParameterItems): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;

  page: number;
  setPage(page: number): void;

  payrollParameterData: PayrollParameterForm;
  setPayrollParameterData(request: PayrollParameterForm): void;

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

  openPayrollItems: boolean;
  setOpenPayrollItems(filterDrawer: boolean): void;

  selectedPayrollItems: PayrollItems[];
  setSelectedPayrollItems: (selectedRecords: PayrollItems[]) => void;

  viewDetailsActiveTab: string;
  setViewDetailsActiveTab: (tab: string) => void;
}

export const usePayrollParameterStore = create<PayrollParameterStoreProps>((set) => ({
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),

  viewItems: PayrollParameterItemsValues,
  setViewItems: (items: PayrollParameterItems) => set({ viewItems: items }),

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

  payrollParameterData: payrollParameter,
  setPayrollParameterData: (payrollParameterData: PayrollParameterForm) =>
    set({ payrollParameterData: payrollParameterData }),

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

  openPayrollItems: false,
  setOpenPayrollItems: (openPayrollItems: boolean) => set({ openPayrollItems: openPayrollItems }),

  selectedPayrollItems: [PayrollItemsValues],
  setSelectedPayrollItems: (selectedPayrollItems: PayrollItems[]) =>
    set({ selectedPayrollItems: selectedPayrollItems }),

  viewDetailsActiveTab: TabNames.Overview,
  setViewDetailsActiveTab: (tab) => set({ viewDetailsActiveTab: tab }),
}));
