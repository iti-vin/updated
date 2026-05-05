import apiService from "@/services/http";
import { USER, USER_GROUP } from "./url";
import { UserItems, UserResponses } from "../models/response/users";
import { filtersToParamsQuery } from "@shared/utils/Params";
import { UserGroupResponse } from "../../UserGroup/models/response";
import { UserForm } from "@shared/hooks/useForm/UserForm";

export const UserServices = {
  getUsers: async (filters?: Record<string, any>) => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<UserResponses>(USER, { params });
    return response;
  },

  getUserById: async (id: number) => {
    const response = await apiService.get<UserItems>(`${USER}/${id}`);
    return response;
  },

  viewUser: async (id: string) => {
    const response = await apiService.get<UserResponses>(`${USER}/${id}`);
    return response;
  },

  getUserGroup: async () => {
    const response = await apiService.get<UserGroupResponse>(USER_GROUP);
    return response;
  },

  getCompanyById: async (id: string) => {
    const response = await apiService.get(`maintenance/company/${id}`);
    return response;
  },

  createUser: async (formData: UserForm) => {
    const response = await apiService.post(USER, formData);
    return response;
  },

  editUser: async (id: number, formData: Record<string, any>) => {
    const response = await apiService.post(`${USER}/${id}`, formData);
    return response;
  },
};
