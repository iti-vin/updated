import { create } from "zustand";
import { FileValidationStep, FileValidationStepType } from "./constant";
import { FormRequestETR, FormRequestValuesETR } from "@shared/hooks/useForm/ETR";

interface EmployeeTimeRecordStoreProps {
  openDialog: string;
  setOpenDialog(dialog: string): void;
  openConfirmation: string;
  setOpenConfirmation(confirm: string): void;
  openAlert: string;
  setOpenAlert(alert: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;

  page: number;
  setPage(page: number): void;

  validateStep: FileValidationStepType;
  setValidateStep: (step: FileValidationStepType) => void;
  reset: () => void;

  requestData: FormRequestETR;
  setRequestData(request: FormRequestETR): void;
  formData: FormData;
  setFormData(request: FormData): void;

  error: string | string[];
  setError(err: string | string[]): void;

  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  selectedFile: File | null;
  setSelectedFile: (file: File | null) => void;
}

export const useEmployeeTimeRecordStore = create<EmployeeTimeRecordStoreProps>((set) => ({
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),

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

  validateStep: FileValidationStep.UPLOAD,
  setValidateStep: (validateStep) => set({ validateStep }),
  reset: () => set({ validateStep: FileValidationStep.UPLOAD }),

  requestData: FormRequestValuesETR,
  setRequestData: (request: FormRequestETR) => set({ requestData: request }),
  formData: new FormData(),
  setFormData: (request: FormData) => set({ formData: request }),

  error: "",
  setError: (err: string | string[]) => set({ error: err }),

  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: {},
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  selectedFile: null,
  setSelectedFile: (file: File | null) => set({ selectedFile: file }),
}));
