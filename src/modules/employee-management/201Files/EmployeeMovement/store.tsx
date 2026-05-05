import { Employee } from "@shared/api/lookups/employee";
import { create } from "zustand";
import { EmployeeMovementItems, employeeMovementItems } from "./components/hooks/types";
import { CreateUpdateMovement, CreateUpdateMovementValues } from "./components/constants/values";

interface EmployeeMovement {
  openModal: string;
  setOpenModal(s: string): void;
  openDrawer: boolean;
  setOpenDrawer(b: boolean): void;

  selectedEmployee: Employee[];
  setSelectedEmployee(a: Employee[]): void;
  page: number;
  setPage(n: number): void;
  pageSize: number;
  setPageSize(n: number): void;
  filterType: string;
  setFilterType(s: string): void;
  searchValue: string;
  setSearchValue(s: string): void;
  title: string;
  setTitle(s: string): void;

  currentStep: number;
  setCurrentStep: (step: number) => void;
  selectedMovements: string[];
  setSelectedMovements: (movements: string[]) => void;
  selectedCorrection: string[];
  setSelectedCorrection: (corrections: string[]) => void;

  showReferenceDate: Record<string, boolean>;
  setShowReferenceDate: (id: string, value: boolean) => void;
  toggleReferenceDate: (id: string) => void;

  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;

  viewItems: EmployeeMovementItems;
  setViewItems(items: EmployeeMovementItems): void;

  formData: FormData;
  setFormData(form: FormData): void;

  movementData: CreateUpdateMovement;
  setMovementData(data: CreateUpdateMovement): void;
}

export const useEmployeeMovementStore = create<EmployeeMovement>((set) => ({
  openModal: "",
  setOpenModal: (s: string) => set({ openModal: s }),
  openDrawer: false,
  setOpenDrawer: (b: boolean) => set({ openDrawer: b }),

  selectedEmployee: [],
  setSelectedEmployee: (a: Employee[]) => set({ selectedEmployee: a }),

  // Employee List
  page: 1,
  setPage: (n: number) => set({ page: n }),
  pageSize: 15,
  setPageSize: (n: number) => set({ pageSize: n }),
  filterType: "Code",
  setFilterType: (s: string) => set({ filterType: s }),
  searchValue: "",
  setSearchValue: (s: string) => set({ searchValue: s }),
  title: "",
  setTitle: (s: string) => set({ title: s }),

  selectedMovements: [],
  setSelectedMovements: (movements) => set({ selectedMovements: movements }),
  selectedCorrection: [],
  setSelectedCorrection: (corrections) => set({ selectedCorrection: corrections }),
  currentStep: 1,
  setCurrentStep: (step) => set({ currentStep: step }),

  showReferenceDate: {},

  setShowReferenceDate: (id, value) =>
    set((state) => ({
      showReferenceDate: { ...state.showReferenceDate, [id]: value },
    })),

  toggleReferenceDate: (id) =>
    set((state) => ({
      showReferenceDate: {
        ...state.showReferenceDate,
        [id]: !state.showReferenceDate[id],
      },
    })),

  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: { Page: 1, PageSize: 15 },
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  viewItems: employeeMovementItems,
  setViewItems: (items: EmployeeMovementItems) => set({ viewItems: items }),

  formData: new FormData(),
  setFormData: (form: FormData) => set({ formData: form }),
  movementData: CreateUpdateMovementValues,
  setMovementData: (data: CreateUpdateMovement) => set({ movementData: data }),
}));
