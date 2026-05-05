import { useMutation } from "@tanstack/react-query";
import { MissedLogServices } from "../services";
import { useMissedLogStore } from "../store/main";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { ModalNames } from "@shared/assets/enums/Modal";
import { BatchMissedLogI } from "../assets/types";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
}

export const useEditMissedLog = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog, ...store } = useMissedLogStore();
  return useMutation({
    mutationFn: async () => MissedLogServices.updateMissedLogRequest(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.Edit);
      store.setReason("");
    },
  });
};

export const useOnBehalfMissedLog = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog, ...store } = useMissedLogStore();
  return useMutation({
    mutationFn: async () => MissedLogServices.createMLFilingOnBehalf(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.OnBehalf);
      store.setReason("");
    },
  });
};

export const useCreateMissedLog = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog, ...store } = useMissedLogStore();
  return useMutation({
    mutationFn: async () => MissedLogServices.createMissedLogRequest(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.New);
      const messages = displayErrors(error);
      setError(messages);
      store.setReason("");
    },
  });
};

export const useSingleEndorseMissedLog = ({ id, onSuccess, formData }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog, ...store } = useMissedLogStore();
  return useMutation({
    mutationFn: async () => MissedLogServices.singleEndorseMissedLog(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
      store.setReason("");
    },
  });
};

export const useSingleApproveMissedLog = ({ id, onSuccess, formData }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog, ...store } = useMissedLogStore();
  return useMutation({
    mutationFn: async () => MissedLogServices.singleApproveMissedLog(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
      store.setReason("");
    },
  });
};

export const useSingleCancelMissedLog = ({ id, onSuccess, formData }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog, ...store } = useMissedLogStore();
  return useMutation({
    mutationFn: async () => MissedLogServices.cancelMissedLogRequest(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
      store.setReason("");
    },
  });
};

export const useBatchApproveMissedLog = ({ onSuccess, formData }: MutationProps<BatchMissedLogI>) => {
  const { setError, setOpenConfirmation, ...store } = useMissedLogStore();
  return useMutation({
    mutationFn: async () => MissedLogServices.batchApproveMissedLog(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
      store.setReason("");
    },
  });
};

export const useBatchEndorseMissedLog = ({ onSuccess, formData }: MutationProps<BatchMissedLogI>) => {
  const { setError, setOpenConfirmation, ...store } = useMissedLogStore();

  return useMutation({
    mutationFn: async () => MissedLogServices.batchEndorseMissedLog(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
      store.setReason("");
    },
  });
};

export const useBatchCancelMissedLog = ({ onSuccess, formData }: MutationProps<BatchMissedLogI>) => {
  const { setError, setOpenConfirmation, ...store } = useMissedLogStore();
  return useMutation({
    mutationFn: async () => MissedLogServices.batchCancelMissedLog(formData),
    onSuccess: (data) => onSuccess!(data),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
      store.setReason("");
    },
  });
};
