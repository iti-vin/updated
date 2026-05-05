import apiService from "@/services/http";
import {
  ADDRESS_INFO_URL,
  CONTACTS_INFO_URL,
  DEPENDENTS_INFO_URL,
  EDUCATION_INFO_URL,
  EMPLOYMENT_INFO_HISTORIES,
  FAMILY_INFO_URL,
  OTHER_INFO_INFORMATION,
  PERSONAL_INFO_URL,
} from "./url";

export const ProfileServices = {
  updateProfileInfoRequest: async (formData: Record<string, any>) => {
    return await apiService.post(PERSONAL_INFO_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  updateAddressInfoRequest: async (formData: Record<string, any>) => {
    return await apiService.post(ADDRESS_INFO_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  updateContactPersonsRequest: async (formData: Record<string, any>) => {
    return await apiService.post(CONTACTS_INFO_URL, formData);
  },

  updateDependentsRequest: async (formData: Record<string, any>) => {
    return await apiService.post(DEPENDENTS_INFO_URL, formData);
  },

  updateEducationalRequest: async (formData: Record<string, any>) => {
    return await apiService.post(EDUCATION_INFO_URL, formData);
  },

  updateEmploymentHistoryRequest: async (formData: Record<string, any>) => {
    return await apiService.post(EMPLOYMENT_INFO_HISTORIES, formData);
  },

  updateOtherInfoRequest: async (formData: Record<string, any>) => {
    return await apiService.post(OTHER_INFO_INFORMATION, formData);
  },

  updateFamilyRequest: async (formData: Record<string, any>) => {
    return await apiService.post(FAMILY_INFO_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};
