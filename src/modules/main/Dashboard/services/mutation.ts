import { useMutation } from "@tanstack/react-query";
import { useDashboardStore } from "../store";
import { LeaveServices } from "@/modules/menu/Leave/services";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { ModalNames } from "@shared/assets/enums/Modal";
import { CTOServices } from "@/modules/menu/CompensatoryTimeOff/services/api";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
}

export const useCreateLeaveMutation = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useDashboardStore();

  return useMutation({
    mutationFn: async () => LeaveServices.createNewRequestLeave(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.NewLeave);
    },
  });
};

export const useCreateCTOMutation = ({ onSuccess, formData }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useDashboardStore();

  return useMutation({
    mutationFn: async () => CTOServices.createCTORequest(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.NewCTO);
    },
  });
};
