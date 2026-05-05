import { useMutation } from "@tanstack/react-query";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { usePayrollDisbursementStore } from "../store";
import { PayrollProcessingServices } from "../services/api";
import { NewRecordPayrollProcessFormInterface } from "@shared/hooks/useForm/ProcessPayroll";

export interface MutationProps {
  onSuccess?: () => void;
  id?: number;
  data: NewRecordPayrollProcessFormInterface;
}

export const useNewPayrollMutation = ({ data, onSuccess }: MutationProps) => {
  const { setError,  } = usePayrollDisbursementStore();

  return useMutation({
    mutationFn: async () => PayrollProcessingServices.createNewPayroll(data),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};
