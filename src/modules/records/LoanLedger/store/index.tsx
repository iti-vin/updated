import { create } from "zustand";
import { LoanFilterFormInterface } from "../components/Filter/FilterDrawer";
import { LoanFiling, LoanFilingItems } from "../models/response/loanFiling";
import { Items } from "../constant/value/LoanFilingValues";
import { LoanLedger } from "../models/response/loanLedger";
import { LoanLedgerValues } from "../constant/value/LoanLedgerValues";

interface ILoanLedgerStore {
  openDialog: string;
  setOpenDialog(dialog: string): void;

  openDrawer: boolean;
  setOpenDrawer(drawer: boolean): void;

  dataFilter: LoanFilterFormInterface;
  setDataFilter(data: LoanFilterFormInterface): void;
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  setStoredIds: (field: string, ids: number[]) => void;

  removeStoredFilter: (key: string) => void;
  removeStoredIds: (field: string, id: number) => void;
  storedPage: Record<string, any>;

  setStoredPage(page: Record<string, any>): void;

  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;

  loanFilingData: LoanFiling | null;
  setLoanFilingData(data: LoanFiling | null): void;
  tableRecords: any[];
  setTableRecords(records: any[]): void;

  viewItems: LoanFilingItems;
  setViewItems(items: LoanFilingItems): void;
  singleItem: LoanFilingItems;
  setSingleItem(items: LoanFilingItems): void;
  selectedRecords: LoanFilingItems[];
  setSelectedRecords(rec: LoanFilingItems[]): void;

  loanLedgerList: LoanLedger;
  setLoanLedgerList: (items: LoanLedger) => void;

  page: number;
  setPage(page: number): void;

  cutoffRange: [string | null, string | null];
  initialCutoffRange: [string | null, string | null];
  setCutoffRange: (value: [string | null, string | null]) => void;
  resetCutoffRange: () => void;
}

export const useLoanLedgerStore = create<ILoanLedgerStore>((set, get) => ({
  viewItems: Items,
  setViewItems: (items: LoanFilingItems) => set({ viewItems: items }),
  singleItem: Items,
  setSingleItem: (items: LoanFilingItems) => set({ singleItem: items }),
  selectedRecords: [],
  setSelectedRecords: (rec: LoanFilingItems[]) => set({ selectedRecords: rec }),

  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),

  dataFilter: {
    documentNo: "",
    dateTransaction: "",
    loanClassification: "",
    loanSource: "",
    loanType: "",
    balance: "",
    filingStatus: [],
  },
  setDataFilter: (data: LoanFilterFormInterface) => set({ dataFilter: data }),
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),

  setStoredIds: (field: string, ids: number[]) =>
    set((state) => ({
      storedFilters: {
        ...state.storedFilters,
        [field]: ids,
      },
    })),

  removeStoredFilter: (key: string) =>
    set((state) => {
      const updatedFilters = { ...state.storedFilters };
      delete updatedFilters[key];
      return { storedFilters: updatedFilters };
    }),

  removeStoredIds: (field: string, id: number) =>
    set((state) => {
      const arr = (state.storedFilters[field] || []).filter((v: number) => v !== id);
      return {
        storedFilters: {
          ...state.storedFilters,
          [field]: arr.length > 0 ? arr : undefined,
        },
      };
    }),

  loanLedgerList: LoanLedgerValues,
  setLoanLedgerList: (items: LoanLedger) => set({ loanLedgerList: items }),

  storedPage: {},
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  openDialog: "",
  setOpenDialog: (dialog: string) => set({ openDialog: dialog }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),

  loanFilingData: null,
  setLoanFilingData: (data: LoanFiling | null) => set({ loanFilingData: data }),
  tableRecords: [],
  setTableRecords: (records: any[]) => set({ tableRecords: records }),

  page: 1,
  setPage: (page: number) => set({ page: page }),

  cutoffRange: [null, null],
  initialCutoffRange: [null, null],
  setCutoffRange: (value) => set({ cutoffRange: value }),
  resetCutoffRange: () => set({ cutoffRange: get().initialCutoffRange }),
}));
