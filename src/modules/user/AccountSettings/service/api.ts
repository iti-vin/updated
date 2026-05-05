import apiService from "@/services/http";
import { CHANGE_PASSWORD, EMPLOYEE_PROFILE, PROFILE_UPLOAD, WORK_INFORMATION } from "./url";
import { IEmployeeProfile } from "../models/response/EmployeeProfile.types";
import { IChangePassword } from "../models/request/ChangePassword.types";
import { getPhotoUrl, parsePhotoData } from "@shared/utils/sharedUtils";
import { ProfileResponse } from "@shared/api/lookups/profile";
// import { PersonalInformation } from "@shared/api/lookups/profile";

export const AccountSettingServices = {
  useChangePassword: async (payload: IChangePassword) => {
    const response = await apiService.post(CHANGE_PASSWORD, payload);
    return response;
  },

  getEmployeeProfile: async () => {
    const response = await apiService.get<IEmployeeProfile>(EMPLOYEE_PROFILE);
    return response;
  },

  useProfileUpload: async (base64Photo: string) => {
    const byteString = atob(base64Photo);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const intArray = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      intArray[i] = byteString.charCodeAt(i);
    }

    const blob = new Blob([intArray], { type: "image/png" });
    const file = new File([blob], "profile.png", { type: "image/png" });

    const formData = new FormData();
    formData.append("Photo", file);

    const response = await apiService.post(PROFILE_UPLOAD, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response;
  },
  getPhoto: async () => {
    const response = await apiService.get<ProfileResponse>(WORK_INFORMATION);
    const photoData = parsePhotoData(response.personalInformation.photo);

    return {
      ...response,
      personalInformation: {
        parsedPhoto: photoData,
        photoUrl: getPhotoUrl(photoData),
      },
    };
  },
};
