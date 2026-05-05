import { PayrollItems, PayrollValues } from "@shared/api/lookups/payroll";
import { create } from "zustand";

export interface PayrollListStore {
  selectedPayrollRecords: PayrollItems[];
  setSelectedPayrollRecords: (selectedPayrollRecords: PayrollItems[]) => void;

  payroll: { id: number; name: string };
  setPayroll: (payroll: { id: number; name: string }) => void;
  payrolls: PayrollItems[];
  setPayrolls: (payroll: PayrollItems[]) => void;

  payrollRecords: PayrollItems[];
  setPayrollRecords: (payrollRecords: PayrollItems[]) => void;
  addPayrollRecords: (payroll: PayrollItems) => void;
  removePayrollRecords: (id: number) => void;

  employeePayrolls: Record<number, PayrollItems[]>;
  setEmployeePayrolls: (employeeId: number, payrolls: PayrollItems[]) => void;
  addEmployeePayroll: (employeeId: number, payroll: PayrollItems) => void;
  removeEmployeePayroll: (employeeId: number, payrollId: number) => void;
}

export const usePayrollListStore = create<PayrollListStore>((set) => ({
  selectedPayrollRecords: [PayrollValues],
  setSelectedPayrollRecords: (payrollRecords: PayrollItems[]) => set({ selectedPayrollRecords: payrollRecords }),

  payroll: { id: 0, name: "" },
  setPayroll: (payroll: { id: number; name: string }) => set({ payroll: payroll }),

  payrolls: [],
  setPayrolls: (payrolls: PayrollItems[]) => set({ payrolls: payrolls }),
  payrollRecords: [],
  setPayrollRecords: (payrollRecords) => set({ payrollRecords }),
  addPayrollRecords: (payroll) =>
    set((state) => ({
      payrollRecords: [...state.payrollRecords, { ...payroll, payrollItems: [] }],
    })),
  removePayrollRecords: (id) =>
    set((state) => ({
      payrollRecords: state.payrollRecords.filter((e) => e.id !== id),
    })),

  employeePayrolls: {},

  setEmployeePayrolls: (employeeId, payrolls) =>
    set((state) => ({
      employeePayrolls: { ...state.employeePayrolls, [employeeId]: payrolls },
    })),

  addEmployeePayroll: (employeeId, payroll) =>
    set((state) => {
      const current = state.employeePayrolls[employeeId] || [];
      return {
        employeePayrolls: {
          ...state.employeePayrolls,
          [employeeId]: [...current, payroll],
        },
      };
    }),

  removeEmployeePayroll: (employeeId, payrollId) =>
    set((state) => ({
      employeePayrolls: {
        ...state.employeePayrolls,
        [employeeId]: (state.employeePayrolls[employeeId] || []).filter((p) => p.id !== payrollId),
      },
    })),
}));
