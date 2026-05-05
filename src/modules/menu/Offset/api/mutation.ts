/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { ModalNames } from "@shared/assets/enums/Modal";
import { useMutation } from "@tanstack/react-query";
import { OffsetServices } from "../services/api";
import { useOffsetStore } from "../store";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { BatchResponse } from "@shared/assets/types/Batch";
import { MutationProps } from "@shared/assets/types/Global";

export const useNewRequestOFF = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOffsetStore();

  return useMutation({
    mutationFn: async () => OffsetServices.createOFFRequest(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.New);
    },
  });
};

export const useEditRequestOFF = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOffsetStore();

  return useMutation({
    mutationFn: async () => OffsetServices.updateOFFRequest(id!, formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.Edit);
    },
  });
};

export const useOnBehalfRequestOFF = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOffsetStore();

  return useMutation({
    mutationFn: async () => OffsetServices.createOFFFileOnBehalf(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.Edit);
    },
  });
};

export const useSingleApproveOFF = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOffsetStore();
  return useMutation({
    mutationFn: async () => OffsetServices.singleApproveOFF(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
    },
  });
};

export const useSingleEndorseOFF = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOffsetStore();
  return useMutation({
    mutationFn: async () => OffsetServices.singleEndorseOFF(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
    },
  });
};

export const useSingleCancelOFF = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useOffsetStore();
  return useMutation({
    mutationFn: async () => OffsetServices.singleCancelOFF(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
    },
  });
};

export const useBatchApproveOFF = ({ formData, onSuccess }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOffsetStore();

  return useMutation({
    mutationFn: async () => OffsetServices.batchApproveOFF(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const message = displayErrors(error);
      setError(message);
      setOpenConfirmation(ModalNames.Empty);
    },
  });
};

export const useBatchEndorseOFF = ({ formData, onSuccess }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOffsetStore();

  return useMutation({
    mutationFn: async () => OffsetServices.batchEndorseOFF(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const message = displayErrors(error);
      setError(message);
      setOpenConfirmation(ModalNames.Empty);
    },
  });
};

export const useBatchCancelOFF = ({ formData, onSuccess }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation } = useOffsetStore();

  return useMutation({
    mutationFn: async () => OffsetServices.batchCancelOFF(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const message = displayErrors(error);
      setError(message);
      setOpenConfirmation(ModalNames.Empty);
    },
  });
};
