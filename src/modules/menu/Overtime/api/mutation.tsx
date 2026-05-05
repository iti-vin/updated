import { OvertimeServices } from "../services/api";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useMutation } from "@tanstack/react-query";
import { useOvertimeStore } from "../store";
import { BatchResponse } from "@shared/assets/types/Batch";
import { displayErrors } from "@shared/hooks/useError";
import { ValidationErrorResponse } from "@shared/assets/types/Error";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
}

export const useNewRequestOT = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOvertimeStore();

  return useMutation({
    mutationFn: async () => OvertimeServices.createOTRequest(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.New);
    },
  });
};

export const useEditRequestOT = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOvertimeStore();

  return useMutation({
    mutationFn: async () => OvertimeServices.updateOTRequest(id!, formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.Edit);
    },
  });
};

export const useOnBehalfRequestOT = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOvertimeStore();

  return useMutation({
    mutationFn: async () => OvertimeServices.createOTFileOnBehalf(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.OnBehalf);
    },
  });
};

export const useSingleEndorseOT = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOvertimeStore();
  return useMutation({
    mutationFn: async () => OvertimeServices.singleEndorseOT(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
    },
  });
};

export const useSingleApproveOT = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOvertimeStore();
  return useMutation({
    mutationFn: async () => OvertimeServices.singleApproveOT(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
    },
  });
};

export const useSingleCancelOT = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOvertimeStore();
  return useMutation({
    mutationFn: async () => OvertimeServices.singleCancelOT(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
    },
  });
};

export const useBatchEndorseOT = ({ formData, onSuccess }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOvertimeStore();
  return useMutation({
    mutationFn: async () => OvertimeServices.batchEndorseOT(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
    },
  });
};

export const useBatchApproveOT = ({ formData, onSuccess }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOvertimeStore();
  return useMutation({
    mutationFn: async () => OvertimeServices.batchApproveOT(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
    },
  });
};

export const useBatchCancelOT = ({ formData, onSuccess }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOvertimeStore();
  return useMutation({
    mutationFn: async () => OvertimeServices.batchCancelOT(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
    },
  });
};
