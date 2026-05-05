import { useMutation } from "@tanstack/react-query";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEmployeeTimeRecordStore } from "../store";
import { EmployeeTimeRecordServices } from "../services";

export interface MutationProps {
  onSuccess?: () => void;
  id?: number;
  formData: FormData;
}

export const useEmployeeTimeRecordMutation = ({ formData, onSuccess }: MutationProps) => {
  const { setError, setOpenConfirmation, setOpenDialog } = useEmployeeTimeRecordStore();
  return useMutation({
    mutationFn: async () => EmployeeTimeRecordServices.createRequest(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenConfirmation(ModalNames.Empty);
      setOpenDialog(ModalNames.New);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};
