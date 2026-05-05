import { useMutation } from "@tanstack/react-query";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ProcessTkServices } from "../services/api";
import { useProcessTkStore } from "../store";

export interface MutationProps {
  onSuccess?: () => void;
  id?: number;
  formData: FormData;
}

export const useCreateNewRecordProcessTk = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useProcessTkStore();
  return useMutation({
    mutationFn: async () => ProcessTkServices.createProcessTk(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.NewRecord);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

export const useUpdateRecordProcessTk = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useProcessTkStore();
  return useMutation({
    mutationKey: ["processTk, update"],
    mutationFn: async () => ProcessTkServices.useUpdateProcessTk({ id, formData }),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};
export const useVerifyRecordProcessTk = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useProcessTkStore();
  return useMutation({
    mutationKey: ["processTk, update"],
    mutationFn: async () => ProcessTkServices.useVerifyProcessTk({ id, formData }),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};
export const useCancelRecordProcessTk = ({ id, formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useProcessTkStore();
  return useMutation({
    mutationKey: ["processTk, update"],
    mutationFn: async () => ProcessTkServices.useCancelProcessTk({ id, formData }),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.View);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};
