import { useFiles201Store } from "../store";
import { useMutation } from "@tanstack/react-query";
import { EmployeeManagementServices } from "../services";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { erJobInfoFormValues, useEditERJobInfoForm } from "@shared/hooks/useForm/ERJobInfo";
import { useEditERTimekeepingForm } from "@shared/hooks/useForm/ERTimekeeping";
import { erPayrollFormValues, useEditERPayrollForm } from "@shared/hooks/useForm/ERPayroll";
import { erTeamItemValues, useEditERTeamsForm } from "@shared/hooks/useForm/ERTeams";
import { useEditOtherInfoForm } from "@shared/hooks/useForm/ProfileOtherInfo";
import { erOtherInfoFormValues } from "@shared/hooks/useForm/EROtherInfo";
import { epInformationValues, useEditEPInformationForm } from "@shared/hooks/useForm/EPInformation";
import { erBasicInformationFormValues, useEditERBasicInfoForm } from "@shared/hooks/useForm/ERBasicInformation";
import { ModalName } from "../constant";
import { erAddressFormValues, useEditERAddressForm } from "@shared/hooks/useForm/ERAddress";
import { erIdentificationFormValues, useEditERIdentificationForm } from "@shared/hooks/useForm/ERIdentification";
import { erFamilyFormValue, useEditERFamilyForm } from "@shared/hooks/useForm/ERFamily";
import { erContactFormValues, useEditERContactForm } from "@shared/hooks/useForm/ERContacts";
import { useEditDependentsForm } from "@shared/hooks/useForm/ProfileDependents";
import { erDependentsFormValues } from "@shared/hooks/useForm/ERDependents";
import { useEditEducationalForm } from "@shared/hooks/useForm/ProfileEducationalAttainment";
import { erEducationalFormValues } from "@shared/hooks/useForm/EREducational";
import { useEditEmploymentHistoryForm } from "@shared/hooks/useForm/ProfileEmploymentHistory";
import { erEmploymentHistoryFormValues } from "@shared/hooks/useForm/EREmploymentHistories";
import { useEmployeeBuilderCompleteForm } from "@shared/hooks/useForm/EmployeeBuilderComplete";

interface Props<T = unknown> {
  onSuccess?: (data?: T) => void;
  formData?: FormData;
  id?: number;
}

export const useERJobInfoMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const jobInfoForm = useEditERJobInfoForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmploymentRecordJobInfoById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setUpdateJobInfo(false);
      store.setEditJobInfo(true);
      store.setRequestedJobInfoData(erJobInfoFormValues);
      jobInfoForm.reset();
    },
  });
};

export const useERTimekeepingMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const timekeepingForm = useEditERTimekeepingForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmploymentRecordTimekeepingById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setUpdateTimekeeping(false);
      store.setEditTimekeeping(true);
      store.setRequestedTimekeepingData([]);
      timekeepingForm.reset();
    },
  });
};

export const useERTeamsMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const teamsForm = useEditERTeamsForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmploymentRecordTeamsById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.Teams);
      store.setRequestedTeamsData([erTeamItemValues]);
      teamsForm.reset();
    },
  });
};

export const useEROtherInformationMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditOtherInfoForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmploymentRecordOtherInfoById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setUpdateOtherInformation(false);
      store.setEditOtherInformation(true);
      store.setRequestedOtherInformationData(erOtherInfoFormValues);
      form.reset();
    },
  });
};

export const useERPayrolMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditERPayrollForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmploymentRecordPayrollById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setUpdatePayroll(false);
      store.setEditPayroll(true);
      store.setRequestedPayrollData(erPayrollFormValues);
      form.reset();
    },
  });
};

export const useEPInformationMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditEPInformationForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfileInformationById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setUpdateInformation(false);
      store.setEditInformation(true);
      store.setRequestedInformationData(epInformationValues);
      form.reset();
    },
  });
};

export const useEPBasicInfoMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditERBasicInfoForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfilePersonalById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.BasicInformation);
      store.setRequestBasicInformationData(erBasicInformationFormValues);
      form.reset();
    },
  });
};

export const useEPAddressMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditERAddressForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfileAddressById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.Address);
      store.setRequestAddressData(erAddressFormValues);
      form.reset();
    },
  });
};

export const useEPIdentificationMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditERIdentificationForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfileIdentificationById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.Identification);
      store.setRequestIdentificationData(erIdentificationFormValues);
      form.reset();
    },
  });
};

export const useEPFamilyMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditERFamilyForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfileFamilyById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.Family);
      store.setRequestFamilyData(erFamilyFormValue);
      form.reset();
    },
  });
};

export const useEPContactsMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditERContactForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfileContactsById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.Contacts);
      store.setRequestContactsData(erContactFormValues);
      form.reset();
    },
  });
};

export const useEPDependentsMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditDependentsForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfileDependentsById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.Dependents);
      store.setRequestDependentsData(erDependentsFormValues);
      form.reset();
    },
  });
};

export const useEPEducationalMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditEducationalForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfileEducationalById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.Educational);
      store.setRequestEducationalData(erEducationalFormValues);
      form.reset();
    },
  });
};

export const useEPEmploymentHistoryMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEditEmploymentHistoryForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.updateEmployeeProfileEmploymentHistoriesById(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.EmploymentHistories);
      store.setRequestEmploymentHistoryData(erEmploymentHistoryFormValues);
      form.reset();
    },
  });
};

export const useEPRequirementsMutation = ({ id, onSuccess }: { id: number; onSuccess?: () => void }) => {
  const store = useFiles201Store();

  return useMutation<any, { response: { data: ValidationErrorResponse }; status: number }, FormData>({
    mutationFn: async (formData: FormData) => {
      return EmployeeManagementServices.updateEmploymentRecordRequirementsById(id!, formData);
    },
    onSuccess: () => {
      onSuccess?.();
    },
    onError: (error) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setDialog(ModalName.Requirements);
    },
  });
};

export const useEmploymentRecordNewMutation = ({ formData }: Props) => {
  const store = useFiles201Store();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.createEmploymentRecordsNew(formData!),

    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.NewEmployee);
    },
  });
};

export const useEmployyeeBuilderPersonalMutation = ({ id, onSuccess }: Omit<Props, "formData">) => {
  const store = useFiles201Store();

  return useMutation({
    mutationFn: async (formData: FormData) => EmployeeManagementServices.createEmployeePersonal(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
    },
  });
};

export const useEmployyeeBuilderJobMutation = ({ id, onSuccess }: Omit<Props, "formData">) => {
  const store = useFiles201Store();

  return useMutation({
    mutationFn: async (formData: FormData) => EmployeeManagementServices.createEmployeeJob(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
    },
  });
};

export const useEmployyeeBuilderPayrollMutation = ({ id, onSuccess }: Omit<Props, "formData">) => {
  const store = useFiles201Store();

  return useMutation({
    mutationFn: async (formData: FormData) => EmployeeManagementServices.createEmployeePayroll(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
    },
  });
};

export const useEmployyeeBuilderCompleteMutation = ({ id, formData, onSuccess }: Props) => {
  const store = useFiles201Store();

  const form = useEmployeeBuilderCompleteForm();

  return useMutation({
    mutationFn: async () => EmployeeManagementServices.createEmployeeComplete(id!, formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      store.setError(messages);
      store.setConfirmation("");
      store.setDialog(ModalName.Address);
      store.setRequestAddressData(erAddressFormValues);
      form.reset();
    },
  });
};
