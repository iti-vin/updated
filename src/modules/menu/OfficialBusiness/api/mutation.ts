import { useMutation } from "@tanstack/react-query";
import { OfficialBusinessServices } from "../services/api";
import { useOfficialBusinessStore } from "../store";
import { displayErrors } from "@shared/hooks/useError";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { BatchResponse } from "@shared/assets/types/Batch";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
  onError?: (error?: { response: { data: ValidationErrorResponse }; status: number }) => void;
}

export const useEditOfficialBusiness = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.updateOBRequest(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.Edit);
    },
  });
};

export const useOnBehalfOfficialBusiness = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.createOBOnBehalf(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.OnBehalf);
    },
  });
};

export const useCreateOfficialBusiness = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.createOBRequest(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.New);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useSingleEndorseOfficialBusiness = ({ id, formData, onSuccess, onError }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.singleEndorseOB(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
      onError!();
    },
  });
};

export const useSingleApproveOfficialBusiness = ({ id, formData, onSuccess, onError }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.singleApproveOB(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
      onError!();
    },
  });
};

export const useSingleCancelOfficialBusiness = ({ id, formData, onSuccess, onError }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.singleCancelOB(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
      onError!();
    },
  });
};

export const useBatchEndorseOfficialBusiness = ({ onSuccess, formData }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.batchEndorseOB(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useBatchApproveOfficialBusiness = ({ onSuccess, formData }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.batchApproveOB(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useBatchCancelOfficialBusiness = ({ onSuccess, formData, onError }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOfficialBusinessStore();
  return useMutation({
    mutationFn: async () => OfficialBusinessServices.batchCancelOB(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
      onError!();
    },
  });
};
