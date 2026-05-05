import { LookUpResponseValues, Response, ResponseItem } from "@shared/assets/types/Global";

export interface EmployeeMovementResponse extends Response {
  items: EmployeeMovementItems[];
}

export interface EmployeeMovementItems extends Omit<ResponseItem, "dateTransaction" | "departmentId"> {
  movement: EmployeeMovements;
}

export interface EmployeeMovements {
  id: number;
  guid: string;
  documentNo: string;
  movementType: {
    id: number;
    name: string;
  };
  docStatus: {
    id: number;
    name: string;
  };
  dateTransaction: string;
  dateEffectivity: string;
  reason: string;
  createdById: number;
  dateModified: string;
  lastModifiedById: number;
  oldValue: string;
  newValue: string;
}

export const employeeMovements: EmployeeMovements = {
  id: 0,
  guid: "",
  documentNo: "",
  movementType: LookUpResponseValues,
  docStatus: LookUpResponseValues,
  dateTransaction: "",
  dateEffectivity: "",
  reason: "",
  createdById: 0,
  dateModified: "",
  lastModifiedById: 0,
  oldValue: "",
  newValue: "",
};

export const employeeMovementItems: EmployeeMovementItems = {
  movement: employeeMovements,
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
};

export const employeeMovementResponse: EmployeeMovementResponse = {
  items: [employeeMovementItems],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};
