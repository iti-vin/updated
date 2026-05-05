/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import apiService from "@/services/http";
import { MAIN_URL } from "./url";

export const EmployeeTimeRecordServices = {
  createRequest: async (formData: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },
};
