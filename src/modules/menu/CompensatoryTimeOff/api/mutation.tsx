/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { useMutation } from "@tanstack/react-query";

import { displayErrors } from "@shared/hooks/useError";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ValidationErrorResponse } from "@shared/assets/types/Error";

import { useCTOStore } from "../store";
import { CTOServices } from "../services/api";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
}

export const useNewRequestCTO = ({ onSuccess, formData }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useCTOStore();

  return useMutation({
    mutationFn: async () => CTOServices.createCTORequest(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.New);
    },
  });
};

export const useEditRequestCTO = ({ id, onSuccess, formData }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useCTOStore();
  return useMutation({
    mutationFn: async () => CTOServices.updateCTORequest(id!, formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.Edit);
    },
  });
};

export const useOnBehalfCTO = ({ onSuccess, formData }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useCTOStore();
  return useMutation({
    mutationFn: async () => CTOServices.createFilingOnBehalf(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.OnBehalf);
    },
  });
};

export const useSingleEndorseCTO = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useCTOStore();

  return useMutation({
    mutationFn: async () => CTOServices.singleEndorseCTO(id!, formData),
    onSuccess: onSuccess!,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useSingleApproveCTO = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useCTOStore();
  return useMutation({
    mutationFn: async () => CTOServices.singleApproveCTO(id!, formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useSingleCancelCTO = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useCTOStore();
  return useMutation({
    mutationFn: async () => CTOServices.singleCancelCTO(id!, formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useBatchApproveCTO = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation } = useCTOStore();
  return useMutation({
    mutationFn: async () => CTOServices.batchApproveCTO(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useBatchEndorseCTO = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation } = useCTOStore();
  return useMutation({
    mutationFn: async () => CTOServices.batchEndorseCTO(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useBatchCancelCTO = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation } = useCTOStore();
  return useMutation({
    mutationFn: async () => CTOServices.batchCancelCTO(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};
