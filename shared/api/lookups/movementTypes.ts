import apiService from "@/services/http";

export interface EmployeeMovement {
  items: Items[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

interface Items {
  id: number;
  code: string;
  guid: string;
  name: string;
  description: string;
}

const ItemsValues: Items = {
  id: 0,
  code: "",
  guid: "",
  name: "",
  description: "",
};

export const EmployeeMovementValues: EmployeeMovement = {
  items: [ItemsValues],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};

export const fetchMovementTypes = async (): Promise<EmployeeMovement> => {
  const response = await apiService.get<EmployeeMovement>("/maintenance/movement-types");
  return response;
};
