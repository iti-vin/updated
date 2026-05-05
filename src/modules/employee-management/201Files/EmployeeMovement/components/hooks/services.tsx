import apiService from "@/services/http";
import { filtersToParamsQuery } from "@shared/utils/Params";
import { EmployeeMovementItems, EmployeeMovementResponse } from "./types";

export const EMPLOYEE_MOVEMENT = "employee-management/employee-movement";

export const EmployeeMovementServices = {
  getAllEmployeeMovement: async (filters?: Record<string, any>): Promise<EmployeeMovementResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<EmployeeMovementResponse>(EMPLOYEE_MOVEMENT, { params });
    return response;
  },

  getEmployeeMovementById: async (id: string): Promise<EmployeeMovementItems> => {
    const response = await apiService.get<EmployeeMovementItems>(`${EMPLOYEE_MOVEMENT}/${id}`);
    return response;
  },

  newEmployeeMovement: async (formData: FormData): Promise<any> => {
    const response = await apiService.post(`${EMPLOYEE_MOVEMENT}/new`, formData);
    return response;
  },
};
