import { useMutation } from "@tanstack/react-query";
import { useProfileStore } from "../store";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { ProfileServices } from "../services";

interface Props<T = unknown> {
  onSuccess?: (data?: T) => void;
  formData?: FormData;
}

export const usePersonalInfoMutation = ({ formData, onSuccess }: Props) => {
  const { ...props } = useProfileStore();

  return useMutation({
    mutationFn: async () => ProfileServices.updateProfileInfoRequest(formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: {
      response: {
        data: ValidationErrorResponse;
      };
      status: number;
    }) => {
      props.setUpdatePersonalInfo(false);
      props.setEditPersonalInfo(true);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};

export const useAddressInfoMutation = ({ formData, onSuccess }: Props) => {
  const { ...props } = useProfileStore();

  return useMutation({
    mutationFn: async () => ProfileServices.updateAddressInfoRequest(formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: {
      response: {
        data: ValidationErrorResponse;
      };
      status: number;
    }) => {
      props.setUpdateAddressInfo(false);
      props.setEditAddressInfo(true);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};

export const useContactPersonsMutation = ({ formData, onSuccess }: Props) => {
  const { ...props } = useProfileStore();

  return useMutation({
    mutationFn: async () => ProfileServices.updateContactPersonsRequest(formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: {
      response: {
        data: ValidationErrorResponse;
      };
      status: number;
    }) => {
      props.setUpdateContacts(false);
      props.setEditContacts(true);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};

export const useDependentsMutation = ({ formData, onSuccess }: Props) => {
  const { ...props } = useProfileStore();

  return useMutation({
    mutationFn: async () => ProfileServices.updateDependentsRequest(formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: {
      response: {
        data: ValidationErrorResponse;
      };
      status: number;
    }) => {
      props.setUpdateDependents(false);
      props.setEditDependents(true);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};

export const useEducationalMutation = ({ formData, onSuccess }: Props) => {
  const { ...props } = useProfileStore();

  return useMutation({
    mutationFn: async () => ProfileServices.updateEducationalRequest(formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: {
      response: {
        data: ValidationErrorResponse;
      };
      status: number;
    }) => {
      props.setUpdateEducationalAttainment(false);
      props.setEditDependents(true);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};

export const useEmploymentHistoryMutation = ({ formData, onSuccess }: Props) => {
  const { ...props } = useProfileStore();

  return useMutation({
    mutationFn: async () => ProfileServices.updateEmploymentHistoryRequest(formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: {
      response: {
        data: ValidationErrorResponse;
      };
      status: number;
    }) => {
      props.setUpdateEmploymentHistory(false);
      props.setEditEmploymentHistory(true);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};

export const useOtherInfoMutation = ({ formData, onSuccess }: Props) => {
  const { ...props } = useProfileStore();

  return useMutation({
    mutationFn: async () => ProfileServices.updateOtherInfoRequest(formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: {
      response: {
        data: ValidationErrorResponse;
      };
      status: number;
    }) => {
      props.setUpdateOtherInfo(false);
      props.setEditOtherInfo(true);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};

export const useFamilyMutation = ({ formData, onSuccess }: Props) => {
  const { ...props } = useProfileStore();

  return useMutation({
    mutationFn: async () => ProfileServices.updateFamilyRequest(formData!),
    onSuccess: () => onSuccess!(),
    onError: (error: {
      response: {
        data: ValidationErrorResponse;
      };
      status: number;
    }) => {
      props.setUpdateFamilyInfo(false);
      props.setEditFamilyInfo(true);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};
