import { useMutation } from "@tanstack/react-query";
import { UserServices } from "./api";
import { UserForm } from "@shared/hooks/useForm/UserForm";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: UserForm;
}

export const useNewUser = ({ formData, onSuccess }: MutationProps) => {
  return useMutation({
    mutationFn: async () => UserServices.createUser(formData),
    onSuccess: onSuccess,
    onError: () => {
      console.warn("error");
    },
  });
};

export const useEditUser = ({ id, formData, onSuccess }: MutationProps) => {
  return useMutation({
    mutationFn: async () => UserServices.editUser(id!, formData),
    onSuccess: onSuccess,
    onError: () => {
      console.warn("error");
    },
  });
};
