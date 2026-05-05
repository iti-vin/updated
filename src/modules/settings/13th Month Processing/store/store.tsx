import { create } from "zustand";
import { ThirteenthMonthValues } from "../assets/Values";
import { ThirteenthMonthtems } from "../models/response/13thMonth";
import { ThirteenthMonthForm } from "@shared/hooks/useForm/13thMonth";

interface ThirteenthMonthStoreProps {
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;
  openAlert: string;
  setOpenAlert(alert: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  viewItems: ThirteenthMonthtems;
  setViewItems(items: ThirteenthMonthtems): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;

  page: number;
  setPage(page: number): void;

  thirteenMonthData: ThirteenthMonthForm;
  setThirteenMonthData(request: ThirteenthMonthForm): void;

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

  followPolicy: boolean;
  setFollowPolicy(followPolicy: boolean): void;

  overrideAbsences: boolean;
  setOverrideAbsences(overrideAbsence: boolean): void;

  overrideUndertime: boolean;
  setOverrideUndertime(overrideUndertime: boolean): void;

  overrideTardi: boolean;
  setOverrideTardi(overrideTardi: boolean): void;

  handleFollowPolicy: () => void;

  openLookUp: boolean;
  setOpenLookUp(openLookUp: boolean): void;

  selectedLookUp: string;
  setSelectedLookUp(selectedLookUp: string): void;

  divisionID: number;
  setDivisionID(departmentID: number): void;

  branchID: number;
  setBranchID(branchID: number): void;
}

export const useThirteenMonthStore = create<ThirteenthMonthStoreProps>((set) => ({
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),

  viewItems: ThirteenthMonthValues,
  setViewItems: (items: ThirteenthMonthtems) => set({ viewItems: items }),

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

  thirteenMonthData: ThirteenthMonthValues,
  setThirteenMonthData: (thirteenMonthData: ThirteenthMonthForm) => set({ thirteenMonthData: thirteenMonthData }),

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

  followPolicy: true,
  setFollowPolicy: (followPolicy: boolean) => set({ followPolicy: followPolicy }),

  overrideAbsences: false,
  setOverrideAbsences: (overrideAbsences: boolean) => set({ overrideAbsences: overrideAbsences }),

  overrideUndertime: false,
  setOverrideUndertime: (overrideUndertime: boolean) => set({ overrideUndertime: overrideUndertime }),

  overrideTardi: false,
  setOverrideTardi: (overrideTardi: boolean) => set({ overrideTardi: overrideTardi }),

  openLookUp: false,
  setOpenLookUp: (openLookUp: boolean) => set({ openLookUp: openLookUp }),

  selectedLookUp: "",
  setSelectedLookUp: (selectedLookUp: string) => set({ selectedLookUp: selectedLookUp }),

  divisionID: 0,
  setDivisionID: (divisionID: number) => set({ divisionID: divisionID }),

  branchID: 0,
  setBranchID: (branchID: number) => set({ branchID: branchID }),

  handleFollowPolicy: () =>
    set({
      followPolicy: true,
      overrideAbsences: false,
      overrideUndertime: false,
      overrideTardi: false,
    }),
}));
