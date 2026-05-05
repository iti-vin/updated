import { ProfileFormProps, profileFormValues } from "@shared/hooks/useForm/Profile";
import { ProfileAddressFormProps, profileAddressFormValues } from "@shared/hooks/useForm/ProfileAddress";
import { ProfileContactsProps, profileContactsValues } from "@shared/hooks/useForm/ProfileContacts";
import { profileDependentsFormValues, ProfileDependentsProps } from "@shared/hooks/useForm/ProfileDependents";
import {
  ProfileEducationalAttainmentProps,
  profileEducationalFormValues,
} from "@shared/hooks/useForm/ProfileEducationalAttainment";
import {
  profileEmploymentHistoryFormValues,
  ProfileEmploymentHistoryProps,
} from "@shared/hooks/useForm/ProfileEmploymentHistory";
import { ProfileIdentificationsProps, profileIdentificationValues } from "@shared/hooks/useForm/ProfileIdentifcations";
import { profileOtherInfoFormValues, ProfileOtherInfoProps } from "@shared/hooks/useForm/ProfileOtherInfo";
import { ProfileFamilyProps, profileFamilyValues } from "@shared/hooks/useForm/ProfleFamilyInfo";
import { create } from "zustand";

interface Props {
  isOpenEditPersonalInfo: boolean;
  setEditPersonalInfo: (modal: boolean) => void;
  isOpenUpdatePersonalInfo: boolean;
  setUpdatePersonalInfo: (modal: boolean) => void;

  isOpenEditAddressInfo: boolean;
  setEditAddressInfo: (modal: boolean) => void;
  isOpenUpdateAddressInfo: boolean;
  setUpdateAddressInfo: (modal: boolean) => void;

  isOpenEditIdentificationsInfo: boolean;
  setEditIdentificationsInfo: (modal: boolean) => void;
  isOpenUpdateIdentificationsInfo: boolean;
  setUpdateIdentificationsInfo: (modal: boolean) => void;
  requestedIdentificationsData: ProfileIdentificationsProps;
  setRequestedIdentificationsData: (request: ProfileIdentificationsProps) => void;

  isOpenEditFamilyInfo: boolean;
  setEditFamilyInfo: (modal: boolean) => void;
  isOpenUpdateFamilyInfo: boolean;
  setUpdateFamilyInfo: (modal: boolean) => void;
  requestedFamilyInfoData: ProfileFamilyProps;
  setRequestedFamilyInfoData: (request: ProfileFamilyProps) => void;

  isOpenEditContacts: boolean;
  setEditContacts: (modal: boolean) => void;
  isOpenUpdateContacts: boolean;
  setUpdateContacts: (modal: boolean) => void;
  requestedContactsData: ProfileContactsProps;
  setRequestedContactsData: (request: ProfileContactsProps) => void;

  isOpenEditDependents: boolean;
  setEditDependents: (modal: boolean) => void;
  isOpenUpdateDependents: boolean;
  setUpdateDependents: (modal: boolean) => void;
  requestedDependentsData: ProfileDependentsProps;
  setRequestedDependentsData: (request: ProfileDependentsProps) => void;

  isOpenEditEducationalAttainment: boolean;
  setEditEducationalAttainment: (modal: boolean) => void;
  isOpenUpdateEducationalAttainment: boolean;
  setUpdateEducationalAttainment: (modal: boolean) => void;
  requestedEducationalData: ProfileEducationalAttainmentProps;
  setRequestedEducationalData: (request: ProfileEducationalAttainmentProps) => void;

  isOpenEditEmploymentHistory: boolean;
  setEditEmploymentHistory: (modal: boolean) => void;
  isOpenUpdateEmploymentHistory: boolean;
  setUpdateEmploymentHistory: (modal: boolean) => void;
  requestedEmploymentHistoryData: ProfileEmploymentHistoryProps;
  setRequestedEmploymentHistoryData: (request: ProfileEmploymentHistoryProps) => void;

  isOpenEditOtherInfo: boolean;
  setEditOtherInfo: (modal: boolean) => void;
  isOpenUpdateOtherInfo: boolean;
  setUpdateOtherInfo: (modal: boolean) => void;
  requestedOtherInfoData: ProfileOtherInfoProps;
  setRequestedOtherInfoData: (request: ProfileOtherInfoProps) => void;

  successAlert: string;
  setSuccessAlert: (modal: string) => void;

  discardConfirmation: string;
  setDiscardConfirmation: (modal: string) => void;

  requestedPersonalData: ProfileFormProps;
  setRequestedPersonalData: (request: ProfileFormProps) => void;

  requestedAddressData: ProfileAddressFormProps;
  setRequestedAddressData: (request: ProfileAddressFormProps) => void;

  formData: FormData;
  setFormData(request: FormData): void;

  error: string | string[];
  setError(err: string | string[]): void;
}

export const useProfileStore = create<Props>((set) => ({
  isOpenEditPersonalInfo: false,
  setEditPersonalInfo: (modal: boolean) => set({ isOpenEditPersonalInfo: modal }),

  isOpenUpdatePersonalInfo: false,
  setUpdatePersonalInfo: (modal: boolean) => set({ isOpenUpdatePersonalInfo: modal }),

  isOpenEditAddressInfo: false,
  setEditAddressInfo: (modal: boolean) => set({ isOpenEditAddressInfo: modal }),
  isOpenUpdateAddressInfo: false,
  setUpdateAddressInfo: (modal: boolean) => set({ isOpenUpdateAddressInfo: modal }),

  isOpenEditIdentificationsInfo: false,
  setEditIdentificationsInfo: (modal: boolean) => set({ isOpenEditIdentificationsInfo: modal }),
  isOpenUpdateIdentificationsInfo: false,
  setUpdateIdentificationsInfo: (modal: boolean) => set({ isOpenUpdateIdentificationsInfo: modal }),
  requestedIdentificationsData: profileIdentificationValues,
  setRequestedIdentificationsData: (request: ProfileIdentificationsProps) =>
    set({ requestedIdentificationsData: request }),

  isOpenEditFamilyInfo: false,
  setEditFamilyInfo: (modal: boolean) => set({ isOpenEditFamilyInfo: modal }),
  isOpenUpdateFamilyInfo: false,
  setUpdateFamilyInfo: (modal: boolean) => set({ isOpenUpdateFamilyInfo: modal }),
  requestedFamilyInfoData: profileFamilyValues,
  setRequestedFamilyInfoData: (request: ProfileFamilyProps) => set({ requestedFamilyInfoData: request }),

  isOpenEditContacts: false,
  setEditContacts: (modal: boolean) => set({ isOpenEditContacts: modal }),
  isOpenUpdateContacts: false,
  setUpdateContacts: (modal: boolean) => set({ isOpenUpdateContacts: modal }),
  requestedContactsData: profileContactsValues,
  setRequestedContactsData: (request: ProfileContactsProps) => set({ requestedContactsData: request }),

  isOpenEditDependents: false,
  setEditDependents: (modal: boolean) => set({ isOpenEditDependents: modal }),
  isOpenUpdateDependents: false,
  setUpdateDependents: (modal: boolean) => set({ isOpenUpdateDependents: modal }),
  requestedDependentsData: profileDependentsFormValues,
  setRequestedDependentsData: (request: ProfileDependentsProps) => set({ requestedDependentsData: request }),

  isOpenEditEducationalAttainment: false,
  setEditEducationalAttainment: (modal: boolean) => set({ isOpenEditEducationalAttainment: modal }),
  isOpenUpdateEducationalAttainment: false,
  setUpdateEducationalAttainment: (modal: boolean) => set({ isOpenUpdateEducationalAttainment: modal }),
  requestedEducationalData: profileEducationalFormValues,
  setRequestedEducationalData: (request: ProfileEducationalAttainmentProps) =>
    set({ requestedEducationalData: request }),

  isOpenEditEmploymentHistory: false,
  setEditEmploymentHistory: (modal: boolean) => set({ isOpenEditEmploymentHistory: modal }),
  isOpenUpdateEmploymentHistory: false,
  setUpdateEmploymentHistory: (modal: boolean) => set({ isOpenUpdateEmploymentHistory: modal }),
  requestedEmploymentHistoryData: profileEmploymentHistoryFormValues,
  setRequestedEmploymentHistoryData: (request: ProfileEmploymentHistoryProps) =>
    set({ requestedEmploymentHistoryData: request }),

  isOpenEditOtherInfo: false,
  setEditOtherInfo: (modal: boolean) => set({ isOpenEditOtherInfo: modal }),
  isOpenUpdateOtherInfo: false,
  setUpdateOtherInfo: (modal: boolean) => set({ isOpenUpdateOtherInfo: modal }),
  requestedOtherInfoData: profileOtherInfoFormValues,
  setRequestedOtherInfoData: (request: ProfileOtherInfoProps) => set({ requestedOtherInfoData: request }),

  successAlert: "",
  setSuccessAlert: (modal: string) => set({ successAlert: modal }),

  discardConfirmation: "",
  setDiscardConfirmation: (modal: string) => set({ discardConfirmation: modal }),

  requestedPersonalData: profileFormValues,
  setRequestedPersonalData: (request: ProfileFormProps) => set({ requestedPersonalData: request }),

  requestedAddressData: profileAddressFormValues,
  setRequestedAddressData: (request: ProfileAddressFormProps) => set({ requestedAddressData: request }),

  formData: new FormData(),
  setFormData: (request: FormData) => set({ formData: request }),

  error: "",
  setError: (err: string | string[]) => set({ error: err }),
}));
