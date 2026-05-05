import { useMutation } from "@tanstack/react-query";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { usePayrollProcessingStore } from "../components/store/main";
import { PayrollProcessingServices } from "../services/api";
import { NewRecordPayrollProcessFormInterface } from "@shared/hooks/useForm/ProcessPayroll";

export interface MutationProps {
  onSuccess?: () => void;
  id?: number;
  data: NewRecordPayrollProcessFormInterface;
}

export const useNewPayrollMutation = ({ data, onSuccess }: MutationProps) => {
  const { setError, setOpenGenerate, setOpenNew } = usePayrollProcessingStore();

  return useMutation({
    mutationFn: async () => PayrollProcessingServices.createNewPayroll(data),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      setOpenGenerate(false);
      setOpenNew(true);
      const messages = displayErrors(error);
      setError(messages);
    },
  });
};

// export const useUpdateRecordProcessTk = ({ id, formData, onSuccess }: MutationProps) => {
//   const { setError, setOpenConfirmation, setOpenDialog } = useProcessTkStore();
//   return useMutation({
//     mutationKey: ["processTk, update"],
//     mutationFn: async () => ProcessTkServices.useUpdateProcessTk({ id, formData }),
//     onSuccess: () => onSuccess!(),
//     onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
//       setOpenConfirmation(ModalNames.Empty);
//       setOpenDialog(ModalNames.View);
//       const messages = displayErrors(error);
//       setError(messages);
//     },
//   });
// };
// export const useVerifyRecordProcessTk = ({ id, formData, onSuccess }: MutationProps) => {
//   const { setError, setOpenConfirmation, setOpenDialog } = useProcessTkStore();
//   return useMutation({
//     mutationKey: ["processTk, update"],
//     mutationFn: async () => ProcessTkServices.useVerifyProcessTk({ id, formData }),
//     onSuccess: () => onSuccess!(),
//     onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
//       setOpenConfirmation(ModalNames.Empty);
//       setOpenDialog(ModalNames.View);
//       const messages = displayErrors(error);
//       setError(messages);
//     },
//   });
// };
// export const useCancelRecordProcessTk = ({ id, formData, onSuccess }: MutationProps) => {
//   const { setError, setOpenConfirmation, setOpenDialog } = useProcessTkStore();
//   return useMutation({
//     mutationKey: ["processTk, update"],
//     mutationFn: async () => ProcessTkServices.useCancelProcessTk({ id, formData }),
//     onSuccess: () => onSuccess!(),
//     onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
//       setOpenConfirmation(ModalNames.Empty);
//       setOpenDialog(ModalNames.View);
//       const messages = displayErrors(error);
//       setError(messages);
//     },
//   });
// };
