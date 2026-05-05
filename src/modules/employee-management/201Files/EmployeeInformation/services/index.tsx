import apiService from "@/services/http";
import { filtersToParamsQuery } from "@shared/utils/Params";
import {
  ADDRESS_URL,
  BASE_URL,
  CONTACTS_URL,
  DEPENDENTS_URL,
  EDUCATIONAL_ATTAINMENTS_URL,
  EMPLOYEES_URL,
  EMPLOYMENT_HISTORIES_URL,
  EMPLOYMENT_RECORDS_URL,
  FAMILY_URL,
  GENERAL_SECTION_URL,
  IDENTIFICATION_URL,
  JOB_INFO_URL,
  LOOK_UP_URL,
  NEW_URL,
  OTHER_INFO_URL,
  PAYROLL_URL,
  PERSONAL_INFO_URL,
  PROFILE_URL,
  REQUIREMENTS_URL,
  TEAMS_URL,
  TIMEKEEPING_URL,
} from "./url";
import { EmploymentRecordEmployeeListResponse } from "../models/response/employeeList";
import { EmploymentRecordResponse } from "../models/response/employmentRecord";
import { EPInformationProps } from "@shared/hooks/useForm/EPInformation";
import { ERBasicInformationFormProps } from "@shared/hooks/useForm/ERBasicInformation";
import { ERAddressFormProps } from "@shared/hooks/useForm/ERAddress";
import { ERIdentificationFormProps } from "@shared/hooks/useForm/ERIdentification";
import { ERFamilyFormProps } from "@shared/hooks/useForm/ERFamily";
import { ERContactFormProps } from "@shared/hooks/useForm/ERContacts";
import { ERDependentFormProps } from "@shared/hooks/useForm/ERDependents";
import { EREducationalFormProps } from "@shared/hooks/useForm/EREducational";
import { EREmploymentHistoryFormProps } from "@shared/hooks/useForm/EREmploymentHistories";
import { EMTeamsResponse } from "../models/response/teams.types";
import { ERTeamsFormProps } from "@shared/hooks/useForm/ERTeams";
import { EMProfileByIdResponse } from "../models/response/emProfileById.types";

export const EmployeeManagementServices = {
  getAllEmployeeList: async (filters?: Record<string, any>): Promise<EmploymentRecordEmployeeListResponse> => {
    const params = filtersToParamsQuery(filters);
    return await apiService.get<EmploymentRecordEmployeeListResponse>(`${BASE_URL}/${EMPLOYEES_URL}`, { params });
  },

  getEmployeeById: async (id: number): Promise<any> => {
    return await apiService.get<any>(`${BASE_URL}/${id}/${PROFILE_URL}`);
  },

  getEmploymentRecordById: async (id: number): Promise<EmploymentRecordResponse> => {
    return await apiService.get<EmploymentRecordResponse>(`${BASE_URL}/${EMPLOYMENT_RECORDS_URL}/new/${id}`);
  },

  updateEmploymentRecordJobInfoById: async (id: number, formData: Record<string, any>): Promise<any> => {
    return await apiService.post<any>(`${BASE_URL}/${id}/${PROFILE_URL}/${JOB_INFO_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  updateEmploymentRecordTimekeepingById: async (id: number, formData: Record<string, any>): Promise<any> => {
    return await apiService.post<any>(`${BASE_URL}/${id}/${PROFILE_URL}/${TIMEKEEPING_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  updateEmploymentRecordPayrollById: async (id: number, formData: Record<string, any>): Promise<any> => {
    return await apiService.post<any>(`${BASE_URL}/${id}/${PROFILE_URL}/${PAYROLL_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  updateEmploymentRecordOtherInfoById: async (id: number, formData: Record<string, any>): Promise<any> => {
    return await apiService.post<any>(`${BASE_URL}/${id}/${PROFILE_URL}/${OTHER_INFO_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  updateEmploymentRecordRequirementsById: async (id: number, formData: Record<string, any>): Promise<any> => {
    return await apiService.post<any>(`${BASE_URL}/${id}/${PROFILE_URL}/${REQUIREMENTS_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  updateEmploymentRecordTeamsById: async (id: number, formData: Record<string, any>): Promise<ERTeamsFormProps> => {
    return await apiService.post<ERTeamsFormProps>(`${BASE_URL}/${id}/${PROFILE_URL}/${TEAMS_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  updateEmployeeProfileInformationById: async (
    id: number,
    formData: Record<string, any>
  ): Promise<EPInformationProps> => {
    return await apiService.post<EPInformationProps>(
      `${BASE_URL}/${id}/${PROFILE_URL}/${GENERAL_SECTION_URL}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },
  updateEmployeeProfilePersonalById: async (
    id: number,
    formData: Record<string, any>
  ): Promise<ERBasicInformationFormProps> => {
    return await apiService.post<ERBasicInformationFormProps>(
      `${BASE_URL}/${id}/${PROFILE_URL}/${PERSONAL_INFO_URL}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },
  updateEmployeeProfileAddressById: async (id: number, formData: Record<string, any>): Promise<ERAddressFormProps> => {
    return await apiService.post<ERAddressFormProps>(`${BASE_URL}/${id}/${PROFILE_URL}/${ADDRESS_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  updateEmployeeProfileIdentificationById: async (
    id: number,
    formData: Record<string, any>
  ): Promise<ERIdentificationFormProps> => {
    return await apiService.post<ERIdentificationFormProps>(
      `${BASE_URL}/${id}/${PROFILE_URL}/${IDENTIFICATION_URL}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },
  updateEmployeeProfileFamilyById: async (id: number, formData: Record<string, any>): Promise<ERFamilyFormProps> => {
    return await apiService.post<ERFamilyFormProps>(`${BASE_URL}/${id}/${PROFILE_URL}/${FAMILY_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  updateEmployeeProfileContactsById: async (id: number, formData: Record<string, any>): Promise<ERContactFormProps> => {
    return await apiService.post<ERContactFormProps>(`${BASE_URL}/${id}/${PROFILE_URL}/${CONTACTS_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  updateEmployeeProfileDependentsById: async (
    id: number,
    formData: Record<string, any>
  ): Promise<ERDependentFormProps> => {
    return await apiService.post<ERDependentFormProps>(`${BASE_URL}/${id}/${PROFILE_URL}/${DEPENDENTS_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  updateEmployeeProfileEducationalById: async (
    id: number,
    formData: Record<string, any>
  ): Promise<EREducationalFormProps> => {
    return await apiService.post<EREducationalFormProps>(
      `${BASE_URL}/${id}/${PROFILE_URL}/${EDUCATIONAL_ATTAINMENTS_URL}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },

  updateEmployeeProfileEmploymentHistoriesById: async (
    id: number,
    formData: Record<string, any>
  ): Promise<EREmploymentHistoryFormProps> => {
    return await apiService.post<EREmploymentHistoryFormProps>(
      `${BASE_URL}/${id}/${PROFILE_URL}/${EMPLOYMENT_HISTORIES_URL}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },

  getAllTeams: async (
    page: number,
    pageSize?: number,
    filterType?: string,
    search?: string,
    filters?: {
      branchId?: number;
      divisionId?: number;
      departmentId?: number;
      sectionId?: number;
      positionGroupId?: number;
      designationId?: number;
    }
  ): Promise<EMTeamsResponse> => {
    const params: Record<string, any> = {};

    if (page >= 1) params.Page = page;
    if (pageSize && pageSize > 0) params.PageSize = pageSize;

    if (filterType && search) params[filterType] = search;
    if (filters?.branchId) params.RequestBranchId = filters.branchId;
    if (filters?.divisionId) params.DivisionId = filters.divisionId;
    if (filters?.departmentId) params.DeptId = filters.departmentId;
    if (filters?.sectionId) params.SectionId = filters.sectionId;
    if (filters?.positionGroupId) params.PositionId = filters.positionGroupId;
    if (filters?.designationId) params.DesignationId = filters.designationId;

    return apiService.get<EMTeamsResponse>(`${BASE_URL}/${LOOK_UP_URL}/${EMPLOYEES_URL}`, { params });
  },

  createEmploymentRecordsNew: async (formData: FormData): Promise<EMProfileByIdResponse> => {
    return await apiService.post<EMProfileByIdResponse>(`${BASE_URL}/${EMPLOYMENT_RECORDS_URL}/${NEW_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  createEmployeePersonal: async (id: number, formData: FormData): Promise<EMProfileByIdResponse> => {
    return await apiService.post<EMProfileByIdResponse>(
      `${BASE_URL}/${EMPLOYMENT_RECORDS_URL}/${NEW_URL}/${id}/personal-information`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },
  createEmployeeJob: async (id: number, formData: FormData): Promise<EMProfileByIdResponse> => {
    return await apiService.post<EMProfileByIdResponse>(
      `${BASE_URL}/${EMPLOYMENT_RECORDS_URL}/${NEW_URL}/${id}/job-information`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },
  createEmployeePayroll: async (id: number, formData: FormData): Promise<EMProfileByIdResponse> => {
    return await apiService.post<EMProfileByIdResponse>(
      `${BASE_URL}/${EMPLOYMENT_RECORDS_URL}/${NEW_URL}/${id}/payroll-information`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },

  createEmployeeComplete: async (id: number, formData: FormData): Promise<EMProfileByIdResponse> => {
    return await apiService.post<EMProfileByIdResponse>(
      `${BASE_URL}/${EMPLOYMENT_RECORDS_URL}/${NEW_URL}/${id}/complete`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },
};
