import { CompanyItems, CompanyItemsValues } from "@shared/api/lookups/companyList";
import { create } from "zustand";

export interface CompanyItemsProps {
  id: number;
  code?: string;
  name: string;
}

export const CompanyItemsValuesProps: CompanyItemsProps = {
  id: 0,
  code: "",
  name: "",
};

export interface CompanyProps {
  selectedCompanyRecords: CompanyItems[];
  setSelectedCompanyRecords: (selectedCompanyRecords: CompanyItems[]) => void;

  company: CompanyItemsProps;
  setCompany: (company: CompanyItemsProps) => void;

  companies: CompanyItems[];
  setCompanies: (companies: CompanyItems[]) => void;

  records: CompanyItems[];
  setRecords: (records: CompanyItems[]) => void;
  addRecord: (company: CompanyItems) => void;
  removeRecord: (id: number) => void;
}

export const useCompanyListStore = create<CompanyProps>((set) => ({
  selectedCompanyRecords: [CompanyItemsValues],
  setSelectedCompanyRecords: (records: CompanyItems[]) => set({ selectedCompanyRecords: records }),

  company: CompanyItemsValuesProps,
  setCompany: (company: CompanyItemsProps) => set({ company: company }),

  companies: [],
  setCompanies: (companies: CompanyItems[]) => set({ companies: companies }),

  records: [],
  setRecords: (records) => set({ records }),
  addRecord: (company) =>
    set((state) => ({
      records: [...state.records, { ...company, payrollItems: [] }],
    })),
  removeRecord: (id) =>
    set((state) => ({
      records: state.records.filter((e) => e.id !== id),
    })),
}));
