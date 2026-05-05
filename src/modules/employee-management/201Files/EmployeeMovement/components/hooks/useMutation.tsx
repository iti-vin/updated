import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { useMutation } from "@tanstack/react-query";
import { EmployeeMovementServices } from "./services";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
}

export const useSingleMovement = ({ onSuccess, formData }: Omit<MutationProps, "id">) => {
  return useMutation({
    mutationFn: async () => await EmployeeMovementServices.newEmployeeMovement(formData),
    onSuccess: onSuccess,
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      console.log(error);
    },
  });
};
