import { CutoffPeriodItems, CutoffPeriodItemsValues } from "@shared/api/lookups/cutoffPeriodList";
import { create } from "zustand";

export interface CutoffPeriodItemsProps {
  id: number;
  code?: string;
  guid?: string;
  companyId?: number;
  branchId?: number;
  name: string;
  description?: string;
  dateFrom?: string;
  dateTo?: string;
  datePayoutSchedule?: string;
  periodId: number;
  periodName: string;
  paymentFrequencyId: number;
  paymentFrequencyName: string;
  payrollGroupId?: number;
  payrollGroupName?: string;
}

export const CutoffPeriodItemsValuesProps: CutoffPeriodItemsProps = {
  id: 0,
  code: "",
  guid: "",
  companyId: 0,
  branchId: 0,
  name: "",
  description: "",
  dateFrom: "",
  dateTo: "",
  datePayoutSchedule: "",
  periodId: 0,
  periodName: "",
  paymentFrequencyId: 0,
  paymentFrequencyName: "",
  payrollGroupId: 0,
  payrollGroupName: "",
};

export interface CutoffPeriodProps {
  selectedRecords: CutoffPeriodItems[];
  setSelectedRecords: (selectedRecords: CutoffPeriodItems[]) => void;

  cutoffPeriod: CutoffPeriodItemsProps;
  setCutoffPeriod: (cutoffPeriod: CutoffPeriodItemsProps) => void;

  records: CutoffPeriodItems[];
  setRecords: (records: CutoffPeriodItems[]) => void;
  addRecord: (cutoffPeriod: CutoffPeriodItems) => void;
  removeRecord: (id: number) => void;
}

export const useCutoffPeriodListStore = create<CutoffPeriodProps>((set) => ({
  selectedRecords: [CutoffPeriodItemsValues],
  setSelectedRecords: (records: CutoffPeriodItems[]) => set({ selectedRecords: records }),

  cutoffPeriod: CutoffPeriodItemsValuesProps,
  setCutoffPeriod: (cutoffPeriod: CutoffPeriodItemsProps) => set({ cutoffPeriod: cutoffPeriod }),
  records: [],
  setRecords: (records) => set({ records }),
  addRecord: (cutoffPeriod) =>
    set((state) => ({
      records: [...state.records, { ...cutoffPeriod, payrollItems: [] }],
    })),
  removeRecord: (id) =>
    set((state) => ({
      records: state.records.filter((e) => e.id !== id),
    })),
}));
