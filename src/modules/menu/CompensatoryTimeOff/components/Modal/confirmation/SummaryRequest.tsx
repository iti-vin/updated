/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { ModalBaseOverlayProps, ModalProps, Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ctoRequestValues, useNewRequestCTOForm } from "@shared/hooks/useForm/CTO";
import { queryClient } from "@/services/client";
import { useCTOStore } from "../../../store";
import { useNewRequestCTO } from "../../../api/mutation";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

type NewRequestFormValues = ReturnType<typeof useNewRequestCTOForm>;
interface RestDayProps extends ModalProps {
  overlayProps?: ModalBaseOverlayProps;
  newForm: NewRequestFormValues;
}

export default function CtoSummaryRequest({ opened, onClose, newForm }: RestDayProps) {
  const {
    setOpenConfirmation,
    setOpenAlert,
    setOpenDialog,
    requestData,
    formData,
    setRequestData,
    clearFiles,
    setError,
  } = useCTOStore();
  const { setTwoDate } = useCTOStore();

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
  };

  const triggerSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["cto", "request"] });
    queryClient.invalidateQueries({ queryKey: ["cto", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["cto_credits"] });
    queryClient.invalidateQueries({ queryKey: ["all_cto_credits"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.New);
    setRequestData(ctoRequestValues);
    setTwoDate([null, null]);
    newForm.reset();
    clearFiles("new");
    setError("");
  };

  const { mutate: createCTO, isPending } = useNewRequestCTO({
    formData: formData,
    onSuccess: triggerSuccess,
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onClose}
      variant="warning"
      title={title.submitRequest}
      isLoading={isPending}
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
      yes={{ onClick: () => createCTO(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.back }}
    />
  );
}
