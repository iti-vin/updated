import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import { useGlobalStore } from "@shared/store";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { useMutation } from "@tanstack/react-query";
import { useCTOStore } from "../../../store";
import { ValidationErrorResponse } from "@shared/assets/types/Error";
import { displayErrors } from "@shared/hooks/useError";
import { CTOServices } from "../../../services/api";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { queryClient } from "@/services/client";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

export default function SummaryDetails({ opened, onClose }: ModalProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, setError, clearFiles, setTrigger, setViewTrigger } =
    useCTOStore();
  const { viewItems, formData, requestData } = useCTOStore();
  const { setTwoDate } = useGlobalStore();
  const onHandleSubmit = () => {
    queryClient.invalidateQueries({ queryKey: ["cto", "request"] });
    queryClient.invalidateQueries({ queryKey: ["cto", "details"] });
    queryClient.invalidateQueries({ queryKey: ["cto", "filings"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.Edit);
    setOpenDialog(ModalNames.Empty);
    clearFiles("edit");
    setTwoDate([null, null]);
    setTrigger(false);
    setViewTrigger(false);
    setError("");
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Edit);
    onClose();
  };

  const { mutate: updateCTO, isPending } = useMutation({
    mutationFn: async () => CTOServices.updateCTORequest(viewItems.filing.id, formData),
    onSuccess: () => onHandleSubmit(),
    onError: (error: { response: { data: ValidationErrorResponse }; status: number }) => {
      const messages = displayErrors(error);
      setError(messages);
      setOpenDialog(ModalNames.Edit);
      setOpenConfirmation(ModalNames.Empty);
    },
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title={title.updateRequest}
      isLoading={isPending}
      yes={{ onClick: updateCTO, title: actionBtn.confirm }}
      no={{ onClick: onHandleBack!, title: actionBtn.keepEditing }}
      children={
        <Stack className="w-full h-full p-4 gap-2">
          <Details
            direction="row"
            label="Leave Period:"
            value={DateTimeUtils.toDateRange(requestData.DateFiled.DateFrom!, requestData.DateFiled.DateTo!)}
          />
          <Details direction="row" label="Leave Option:" value={requestData.LeaveOption.Name} />
          <Details direction="row" label="Reference No:" value={requestData.ReferenceNo} />
        </Stack>
      }
    />
  );
}
