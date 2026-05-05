import { ProfileResponse, profileResponseValues } from "@shared/api/lookups/profile";
import { create } from "zustand";

interface GlobalInterface {
  // Date Range
  twoDate: [string | null, string | null];
  setTwoDate(date: [string | null, string | null]): void;
  cutOffPeriod: [string | null, string | null];
  setCutOffPeriod(date: [string | null, string | null]): void;

  formStatus: number[];
  setFormStatus(form: number[]): void;

  openEmployeeList: boolean;
  setOpenEmployeeList(value: boolean): void;
  openCutoffPeriodList: boolean;
  setOpenCutoffPeriodList(value: boolean): void;
  openTKProcess: boolean;
  setOpenTKProcess(value: boolean): void;
  openCompanyList: boolean;
  setOpenCompanyList(value: boolean): void;
  openPayrollList: boolean;
  setOpenPayrollList(value: boolean): void;

  openLocation: boolean;
  setOpenLocation(value: boolean): void;

  initialCutOff: [string | null, string | null];
  currentCutOff: [string | null, string | null];

  isCutOffDirty: boolean;

  setInitialCutOff: (from: string | null, to: string | null) => void;
  setCurrentCutOff: (from: string | null, to: string | null) => void;

  softClearCutOff: () => void;
  restoreCutOff: () => void;

  profileItems: ProfileResponse;
  setProfileItems: (items: ProfileResponse) => void;
}

export const useGlobalStore = create<GlobalInterface>((set, get) => ({
  // Date Range
  twoDate: [null, null],
  setTwoDate: (date: [string | null, string | null]) => set({ twoDate: date }),
  cutOffPeriod: [null, null],
  setCutOffPeriod: (date: [string | null, string | null]) => set({ cutOffPeriod: date }),

  formStatus: [],
  setFormStatus: (form: number[]) => set({ formStatus: form }),

  openEmployeeList: false,
  setOpenEmployeeList: (value: boolean) => set({ openEmployeeList: value }),
  openCutoffPeriodList: false,
  setOpenCutoffPeriodList: (value: boolean) => set({ openCutoffPeriodList: value }),
  openTKProcess: false,
  setOpenTKProcess: (value: boolean) => set({ openTKProcess: value }),

  openLocation: false,
  setOpenLocation: (value: boolean) => set({ openLocation: value }),
  openCompanyList: false,
  setOpenCompanyList: (value: boolean) => set({ openCompanyList: value }),
  openPayrollList: false,
  setOpenPayrollList: (value: boolean) => set({ openPayrollList: value }),

  initialCutOff: [null, null],
  currentCutOff: [null, null],

  isCutOffDirty: false,

  setInitialCutOff: (from, to) =>
    set({
      initialCutOff: [from, to],
      currentCutOff: [from, to],
      isCutOffDirty: false,
    }),

  setCurrentCutOff: (from, to) => set({ currentCutOff: [from, to] }),

  softClearCutOff: () => set({ currentCutOff: [null, null] }),

  restoreCutOff: () => set({ currentCutOff: get().initialCutOff }),
  profileItems: profileResponseValues,
  setProfileItems: (items: ProfileResponse) => set({ profileItems: items }),
}));
