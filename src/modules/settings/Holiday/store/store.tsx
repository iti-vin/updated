import { create } from "zustand";
import { HolidayItemsValues } from "../assets/Values";
import { LocationValues } from "@shared/api/lookups/location";
import { HolidayItems, LocationItems } from "../models/response/holidayModel";
import { holiday, HolidayForm } from "@shared/hooks/useForm/Holiday";

interface HolidayStoreProps {
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;
  openAlert: string;
  setOpenAlert(alert: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  viewItems: HolidayItems;
  setViewItems(items: HolidayItems): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;

  page: number;
  setPage(page: number): void;

  holidayData: HolidayForm;
  setHolidayData(request: HolidayForm): void;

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

  selectedLocation: LocationItems;
  setSelectedLocation: (selectedRecords: LocationItems) => void;
}

export const useHolidayStore = create<HolidayStoreProps>((set) => ({
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),

  viewItems: HolidayItemsValues,
  setViewItems: (items: HolidayItems) => set({ viewItems: items }),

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

  holidayData: holiday,
  setHolidayData: (holidayData: HolidayForm) => set({ holidayData: holidayData }),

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

  selectedLocation: LocationValues,
  setSelectedLocation: (selectedLocation: LocationItems) => set({ selectedLocation: selectedLocation }),
}));
