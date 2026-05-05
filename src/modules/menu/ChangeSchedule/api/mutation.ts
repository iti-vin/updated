import { useMutation } from "@tanstack/react-query";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { CosServices } from "../services/api";
import { useChangeOfScheduleStore } from "../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { BatchResponse } from "@shared/assets/types/Batch";
import { BatchStatus } from "@shared/assets/types/Global";

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
  editLog?: string;
}

export const useEditCos = ({ id, formData, onSuccess }: MutationProps) => {
  const { ...props } = useChangeOfScheduleStore();
  return useMutation({
    mutationFn: async () => CosServices.updateCOSRequest(id!, formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      props.setError(messages);
      props.setOpenConfirmation("");
      props.setOpenDialog(ModalNames.Edit);
    },
  });
};

export const useOnBehalfCos = ({ formData, onSuccess }: MutationProps) => {
  const { ...props } = useChangeOfScheduleStore();
  return useMutation({
    mutationFn: async () => CosServices.createCOSOnBehalf(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      props.setError(messages);
      props.setOpenConfirmation("");
      props.setOpenDialog(ModalNames.OnBehalf);
    },
  });
};

export const useCreateCos = ({ formData, onSuccess }: MutationProps) => {
  const { ...props } = useChangeOfScheduleStore();
  return useMutation({
    mutationFn: async () => CosServices.createCOSRequest(formData),
    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      props.setOpenConfirmation("");
      props.setOpenDialog(ModalNames.New);
      const messages = displayErrors(error);
      props.setError(messages);
    },
  });
};

export const useSingleEndorseCos = ({ id, onSuccess, formData }: MutationProps) => {
  const { ...props } = useChangeOfScheduleStore();
  const currentItem = props.viewItems || props.singleItem;

  return useMutation({
    mutationFn: async () => {
      if (!currentItem) throw new Error("No item to endorse");
      const endorseId = currentItem?.filing?.id;
      if (!endorseId) throw new Error("Invalid endorse ID");
      await CosServices.singleEndorseCOS(id!, formData);
    },
    onSuccess: () => onSuccess?.(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      props.setOpenConfirmation("");
      props.setOpenEndorse(false);
      props.setOpenDialog(ModalNames.View);
      props.setError(messages);
      props.setReason("");
    },
  });
};

export const useSingleApproveCos = ({ id, onSuccess, formData }: MutationProps) => {
  const { ...props } = useChangeOfScheduleStore();
  const currentItem = props.viewItems || props.singleItem;
  return useMutation({
    mutationFn: async () => {
      if (!currentItem) throw new Error("No item to approve");
      const approveId = currentItem?.filing?.id;
      if (!approveId) throw new Error("Invalid approve ID");

      await CosServices.singleApproveCOS(id!, formData);
    },

    onSuccess: () => onSuccess!(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      props.setOpenConfirmation("");
      props.setOpenApprove(false);
      props.setOpenDialog(ModalNames.View);
      props.setError(messages);
      props.setReason("");
    },
  });
};

export const useBatchApproveCOSMutation = ({ onSuccess, formData }: MutationProps<BatchResponse>) => {
  const { setOpenConfirmation, ...props } = useChangeOfScheduleStore();

  return useMutation({
    mutationFn: async () => CosServices.batchApproveCOS(formData),
    onSuccess: onSuccess,
    onError: () => {
      setOpenConfirmation("");

      const total = props.selectedRecords.length;
      const requestLabel = total > 1 ? "filings" : "filing";

      props.setBatchCount(total);
      props.setBatchStatus(BatchStatus.Failed);

      props.setSuccess("");
      props.setWarning(total > 1 ? `${total} ${requestLabel} failed to approve!` : "");
      props.setOpenAlert(ModalNames.BatchApprove);
      props.setReason("");

      props.setReason("");
    },
  });
};

export const useBatchCancelCOSMutation = ({ onSuccess, formData }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation, ...props } = useChangeOfScheduleStore();
  return useMutation({
    mutationFn: async () => CosServices.batchCancelCOS(formData),
    onSuccess: onSuccess,
    onError: () => {
      setOpenConfirmation("");

      const total = props.selectedRecords.length;
      const requestLabel = total > 1 ? "filings" : "filing";

      props.setBatchCount(total);
      props.setBatchStatus(BatchStatus.Failed);

      props.setSuccess("");
      props.setWarning(total > 1 ? `${total} ${requestLabel} failed to cancel!` : "");
      props.setOpenAlert(ModalNames.BatchCancel);
      props.setReason("");

      props.setReason("");
    },
  });
};

export const useBatchEndorseCOSMutation = ({ onSuccess, formData }: MutationProps<BatchResponse>) => {
  const { setError, setOpenConfirmation, ...props } = useChangeOfScheduleStore();
  return useMutation({
    mutationFn: async () => CosServices.batchEndorseCOS(formData),
    onSuccess: onSuccess,
    onError: () => {
      setOpenConfirmation("");

      const total = props.selectedRecords.length;
      const requestLabel = total > 1 ? "filings" : "filing";

      props.setBatchCount(total);
      props.setBatchStatus(BatchStatus.Failed);

      props.setSuccess("");
      props.setWarning(total > 1 ? `${total} ${requestLabel} failed to endorse!` : "");
      props.setOpenAlert(ModalNames.BatchEndorse);
      props.setReason("");

      props.setReason("");
    },
  });
};
