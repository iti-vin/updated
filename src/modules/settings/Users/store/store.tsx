import { create } from "zustand";
import { UserValues } from "../assets/Values";
import { UserItems } from "../models/response/users";
import { UserForm, userFormValues } from "@shared/hooks/useForm/UserForm";
import { ProfileResponse, profileResponseValues } from "@shared/api/lookups/profile";

interface UserDataConfirmation {
  employeeName: string;
  employeeAddress: string;
  username: string;
  passwordExpiration: number;
  userGroup: string;
  payrollGroup: string;
}

const userDataConfirmationValues: UserDataConfirmation = {
  employeeName: "",
  employeeAddress: "",
  username: "",
  passwordExpiration: 0,
  userGroup: "",
  payrollGroup: "",
};
interface StoreProps {
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;
  openAlert: string;
  setOpenAlert(alert: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  viewItems: UserItems;
  setViewItems(items: UserItems): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;

  page: number;
  setPage(page: number): void;

  userData: UserDataConfirmation;
  setUserData(request: UserDataConfirmation): void;

  error: string | string[];
  setError(err: string | string[]): void;

  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  profileData: ProfileResponse;
  setProfileData: (data: ProfileResponse) => void;

  formData: UserForm;
  setFormData: (data: UserForm) => void;

  filterDrawer: boolean;
  setFilterDrawer(filterDrawer: boolean): void;

  triggerView: boolean;
  setTriggerView(filterDrawer: boolean): void;

  checkedPermissions: string[];
  setCheckedPermissions(checkedPermissions: string[]): void;
}

export const useUserStore = create<StoreProps>((set) => ({
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),

  viewItems: UserValues,
  setViewItems: (items: UserItems) => set({ viewItems: items }),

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

  userData: userDataConfirmationValues,
  setUserData: (userData: UserDataConfirmation) => set({ userData: userData }),

  error: "",
  setError: (err: string | string[]) => set({ error: err }),

  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: {},
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  profileData: profileResponseValues,
  setProfileData: (data: ProfileResponse) => set({ profileData: data }),

  formData: userFormValues,
  setFormData: (data: UserForm) => set({ formData: data }),

  filterDrawer: false,
  setFilterDrawer: (filterDrawer: boolean) => set({ filterDrawer: filterDrawer }),

  triggerView: false,
  setTriggerView: (triggerView: boolean) => set({ triggerView: triggerView }),

  checkedPermissions: [],
  setCheckedPermissions: (checkedPermissions: string[]) => set({ checkedPermissions: checkedPermissions }),
}));
