import { create } from "zustand";
import { PayrollProcessingItems, PayrollProcessingItemsValues } from "../../models/response/PayrollProcessing";
import {
  NewRecordPayrollProcessFormInterface,
  NewRecordPayrollProcessFormValues,
} from "@shared/hooks/useForm/ProcessPayroll";

interface PayrollProcessing {
  // Modal Booleans
  openNew: boolean;
  setOpenNew(b: boolean): void;
  openView: boolean;
  setOpenView(b: boolean): void;
  openGenerate: boolean;
  setOpenGenerate(b: boolean): void;
  openDiscard: boolean;
  setOpenDiscard(b: boolean): void;
  openProcess: boolean;
  setOpenProcess(b: boolean): void;
  openPost: boolean;
  setOpenPost(b: boolean): void;
  openCancel: boolean;
  setOpenCancel(b: boolean): void;

  openSuccess: boolean;
  setOpenSuccess(b: boolean): void;

  // New Record Booleans
  checkedLoan: boolean;
  setCheckedLoan(b: boolean): void;
  checkedIncDeduct: boolean;
  setCheckedIncDeduct(b: boolean): void;
  checkedRetroPay: boolean;
  setCheckedRetroPay(b: boolean): void;
  checkedLeaveConversion: boolean;
  setCheckedLeaveConversion(b: boolean): void;
  checkedNthMonth: boolean;
  setCheckedNthMonth(b: boolean): void;
  checkedServiceCharge: boolean;
  setCheckedServiceCharge(b: boolean): void;

  // States
  status: string;
  setStatus(s: string): void;
  datePosted: string;
  setDatePosted(s: string): void;
  loading: boolean;
  setLoading(load: boolean): void;
  error: string | string[];
  setError(err: string | string[]): void;

  viewItems: PayrollProcessingItems;
  setViewItems(items: PayrollProcessingItems): void;
  singleItem: PayrollProcessingItems;
  setSingleItem(items: PayrollProcessingItems): void;
  //--- Params
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  requestedData: NewRecordPayrollProcessFormInterface;
  setRequestedData(data: NewRecordPayrollProcessFormInterface): void;

  formData: FormData;
  setFormData: (data: FormData) => void;
}

export const usePayrollProcessingStore = create<PayrollProcessing>((set) => ({
  // Modal Booleans
  openNew: false,
  setOpenNew: (b: boolean) => set({ openNew: b }),
  openView: false,
  setOpenView: (b: boolean) => set({ openView: b }),
  openGenerate: false,
  setOpenGenerate: (b: boolean) => set({ openGenerate: b }),
  openDiscard: false,
  setOpenDiscard: (b: boolean) => set({ openDiscard: b }),

  openProcess: false,
  setOpenProcess: (b: boolean) => set({ openProcess: b }),
  openPost: false,
  setOpenPost: (b: boolean) => set({ openPost: b }),
  openCancel: false,
  setOpenCancel: (b: boolean) => set({ openCancel: b }),

  openSuccess: false,
  setOpenSuccess: (b: boolean) => set({ openSuccess: b }),

  // New Record Booleans
  checkedLoan: false,
  setCheckedLoan: (b: boolean) => set({ checkedLoan: b }),
  checkedIncDeduct: false,
  setCheckedIncDeduct: (b: boolean) => set({ checkedIncDeduct: b }),
  checkedRetroPay: false,
  setCheckedRetroPay: (b: boolean) => set({ checkedRetroPay: b }),
  checkedLeaveConversion: false,
  setCheckedLeaveConversion: (b: boolean) => set({ checkedLeaveConversion: b }),
  checkedNthMonth: false,
  setCheckedNthMonth: (b: boolean) => set({ checkedNthMonth: b }),
  checkedServiceCharge: false,
  setCheckedServiceCharge: (b: boolean) => set({ checkedServiceCharge: b }),

  status: "",
  setStatus: (s: string) => set({ status: s }),
  datePosted: "",
  setDatePosted: (s: string) => set({ datePosted: s }),
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  error: "",
  setError: (err: string) => set({ error: err }),

  viewItems: PayrollProcessingItemsValues,
  setViewItems: (items: PayrollProcessingItems) => set({ viewItems: items }),
  singleItem: PayrollProcessingItemsValues,
  setSingleItem: (items: PayrollProcessingItems) => set({ singleItem: items }),

  //--- Params
  storedFilters: {},
  setStoredFilters: (filter: Record<string, PayrollProcessingItems>) => set({ storedFilters: filter }),
  storedPage: [],
  setStoredPage: (page: Record<string, PayrollProcessingItems>) => set({ storedPage: page }),

  requestedData: NewRecordPayrollProcessFormValues,
  setRequestedData: (data: NewRecordPayrollProcessFormInterface) => set({ requestedData: data }),

  formData: new FormData(),
  setFormData: (data: FormData) => set({ formData: data }),
}));
