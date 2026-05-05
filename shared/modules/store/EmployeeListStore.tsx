import { Employee, EmployeeValues } from "@shared/api/lookups/employee";
import { create } from "zustand";

export interface EmployeeListStore {
  selectedRecords: Employee[];
  setSelectedRecords: (selectedRecords: Employee[]) => void;

  employee: { id: number; name: string };
  setEmployee: (employee: { id: number; name: string }) => void;

  approver: { id: number; name: string };
  setApprover: (approver: { id: number; name: string }) => void;

  reviewer: { id: number; name: string };
  setReviewer: (reviewer: { id: number; name: string }) => void;

  scheduler: { id: number; name: string };
  setScheduler: (reviewer: { id: number; name: string }) => void;

  employees: Employee[];
  setEmployees: (employee: Employee[]) => void;

  selectedSchedulers: Employee[];
  setSelectedSchedulers: (selectedSchedulers: Employee[]) => void;

  selectedReviewers: Employee[];
  setSelectedReviewers: (selectedReviewers: Employee[]) => void;

  selectedApprovers: Employee[];
  setSelectedApprovers: (selectedApprovers: Employee[]) => void;

  records: Employee[];
  setRecords: (records: Employee[]) => void;
  addRecord: (employee: Employee) => void;
  removeRecord: (id: number) => void;
}

export const useEmployeeListStore = create<EmployeeListStore>((set) => ({
  selectedRecords: [EmployeeValues],
  // setSelectedRecords: (records: Employee[]) => set({ selectedRecords: records }),

  setSelectedRecords: (records: Employee[] | undefined) =>
    set({
      selectedRecords: (records ?? []).map((emp) => {
        if (!emp) return emp as Employee;

        const schedulerExists = !!emp.scheduler?.id;
        const reviewerExists = !!emp.reviewer?.id;
        const approverExists = !!emp.approver?.id;

        return {
          ...emp,
          hasExisting: schedulerExists ? schedulerExists : reviewerExists && approverExists,
          ...(emp.scheduler && { previousScheduler: emp.scheduler }),
          ...(emp.reviewer && { previousReviewer: emp.reviewer }),
          ...(emp.approver && { previousApprover: emp.approver }),
        };
      }),
    }),

  employee: { id: 0, name: "" },
  setEmployee: (employee: { id: number; name: string }) => set({ employee: employee }),

  reviewer: { id: 0, name: "" },
  setReviewer: (reviewer: { id: number; name: string }) => set({ reviewer: reviewer }),

  approver: { id: 0, name: "" },
  setApprover: (approver: { id: number; name: string }) => set({ approver: approver }),

  scheduler: { id: 0, name: "" },
  setScheduler: (scheduler: { id: number; name: string }) => set({ scheduler: scheduler }),

  selectedSchedulers: [],
  setSelectedSchedulers: (selectedSchedulers: Employee[]) => set({ selectedSchedulers: selectedSchedulers }),

  selectedReviewers: [],
  setSelectedReviewers: (selectedReviewers: Employee[]) => set({ selectedReviewers: selectedReviewers }),

  selectedApprovers: [],
  setSelectedApprovers: (selectedApprovers: Employee[]) => set({ selectedApprovers: selectedApprovers }),

  employees: [],
  setEmployees: (employees: Employee[]) => set({ employees: employees }),
  records: [],
  setRecords: (records) => set({ records }),
  addRecord: (employee) =>
    set((state) => ({
      records: [...state.records, { ...employee, payrollItems: [] }],
    })),
  removeRecord: (id) =>
    set((state) => ({
      records: state.records.filter((e) => e.id !== id),
    })),
}));
