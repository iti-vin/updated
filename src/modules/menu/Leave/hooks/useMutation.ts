import { useMutation } from "@tanstack/react-query";

import { displayErrors } from "@shared/hooks/useError";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ValidationErrorResponse } from "@shared/assets/types/Error";

import { LeaveServices } from "../services";
import useLeaveStore from "../store/LeaveStore";
import { BatchResponse } from "@shared/assets/types/Batch";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
}

export const useCreateRequestLeave = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.createNewRequestLeave(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.New);
    },
  });
};

export const useEditRequestLeave = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.updateRequestLeave(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.Edit);
    },
  });
};

export const useOnBehalfRequestLeave = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.createOnBehalfLeave(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.OnBehalf);
    },
  });
};

export const useSingleApproveLeave = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.singleApproveLeave(id!, formData),
    onSuccess: onSuccess!,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useSingleEndorseLeave = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.singleEndorseLeave(id!, formData),
    onSuccess: onSuccess!,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useSingleCancelLeave = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.singleCancelLeave(id!, formData),
    onSuccess: onSuccess!,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useBatchApproveLeave = ({ onSuccess, formData }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.batchApproveLeave(formData),
    onSuccess: onSuccess!,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useBatchEndorseLeave = ({ onSuccess, formData }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.batchEndorseLeave(formData),
    onSuccess: onSuccess!,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useBatchCancelLeave = ({ onSuccess, formData }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useLeaveStore();
  return useMutation({
    mutationFn: async () => LeaveServices.batchCancelLeave(formData),
    onSuccess: onSuccess!,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};
