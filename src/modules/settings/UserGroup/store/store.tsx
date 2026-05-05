import { create } from "zustand";
import { UserGroupValues } from "../assets/Values";
import { ModuleItem, ModuleList, UserGroupItems } from "../models/response/userGroup";
import { UserGroupForm } from "@shared/hooks/useForm/UserGroup";

interface StoreProps {
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;
  openAlert: string;
  setOpenAlert(alert: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  viewItems: UserGroupItems;
  setViewItems(items: UserGroupItems): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;

  page: number;
  setPage(page: number): void;

  userGroupData: UserGroupForm;
  setUserGroupData(request: UserGroupForm): void;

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

  openModuleLookUp: boolean;
  setOpenModuleLookUp(openModuleLookUp: boolean): void;

  selectedModules: ModuleList[];
  setSelectedModules(selectedModules: ModuleList[]): void;

  specificModule: ModuleItem | null;
  setSpecificModule(specificModule: ModuleItem | null): void;
}

export const useUserGroupStore = create<StoreProps>((set) => ({
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),

  viewItems: UserGroupValues,
  setViewItems: (items: UserGroupItems) => set({ viewItems: items }),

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

  userGroupData: UserGroupValues,
  setUserGroupData: (userGroupData: UserGroupForm) => set({ userGroupData: userGroupData }),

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

  openModuleLookUp: false,
  setOpenModuleLookUp: (openModuleLookUp: boolean) => set({ openModuleLookUp: openModuleLookUp }),

  selectedModules: [],
  setSelectedModules: (selectedModules: ModuleList[]) => set({ selectedModules: selectedModules }),

  specificModule: null,
  setSpecificModule: (specificModule: ModuleItem | null) => set({ specificModule: specificModule }),
}));
