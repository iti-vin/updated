import { useChangeOfScheduleStore } from "../../../store";
import { useMutation } from "@tanstack/react-query";
import { CosServices } from "../../../services/api";
import { queryClient } from "@/services/client";
import { SingleData } from "../../../models/request";
import { cosQueryKeys } from "../../../assets/query";
import Confirmation from "@shared/ui/modals/confirmation";
import { ModalBaseOverlayProps, Stack } from "@mantine/core";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import Details from "@shared/ui/display/Details";
import { formatName as properCase, handleFormatName } from "@shared/utils/sharedUtils";
import { Panel } from "@shared/assets/types/Global";
import { COS_QUERY_KEYS } from "../../../constant";
import { TextArea } from "@shared/components";
import { useState } from "react";
import { ScheduleField, ScheduleType } from "../../../shared/ScheduleField";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalNames } from "@shared/assets/enums/Modal";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";
import { fieldErrorMessage } from "@shared/assets/data/error-messages.json";
import { useProfileQuery } from "@shared/api/lookups";
interface ICancelConfirmation {
  onConfirm?: () => void;
  onCancel?: () => void;
  overlayProps?: ModalBaseOverlayProps;
  setCloseModal?: string;
  panel: Panel;
  opened: boolean;
}

export default function CancelConfirmation({ opened, panel }: ICancelConfirmation) {
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const store = useChangeOfScheduleStore();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const currentItem = store.singleItem;
  if (!currentItem) return null;
  const cancelId = currentItem?.filing?.id;

  const datePeriodFiled = AbbreviatedMonthDateRange(
    store.singleItem.filing.dateFiled.dateFrom,
    store.singleItem.filing.dateFiled.dateTo
  );
  const generateEditLog = generateHistoryItem(store.reason, formatName, "Cancelled", datePeriodFiled);

  const editLog = appendHistoryItem(store.singleItem.editLog, generateEditLog);

  const { mutate: cancelRequest, isPending } = useMutation({
    mutationKey: ["cancelCOS", cancelId, panel],
    mutationFn: async () => {
      if (!currentItem) throw new Error("No item to cancel");
      if (!cancelId) throw new Error("Invalid cancel ID");
      const formData = new FormData();
      appendFormData(formData, {
        ...SingleData(currentItem),
        ReferenceNo: store.singleItem.filing.referenceNo,
        EditLog: editLog,
      });
      return CosServices.singleCancelCOS(cancelId, formData);
    },
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.BADGE_REVIEWAL] });
      queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.BADGE_APPROVAL] });
      queryClient.invalidateQueries({ queryKey: cosQueryKeys.base });
      queryClient.invalidateQueries({ queryKey: ["cos"] });

      const panelQueries = {
        REQUEST: ["my_cos"],
        REVIEWAL: ["reviewal_cos"],
        APPROVAL: ["approval_cos"],
        FILINGS: ["filings_cos"],
      };

      if (panelQueries[panel]) {
        queryClient.invalidateQueries({ queryKey: panelQueries[panel] });
      }

      store.setOpenConfirmation("");
      store.setOpenAlert(ModalNames.SingleCancel);
      store.setReason("");
      store.setError("");
    },
    onError: (error: any) => {
      store.setOpenConfirmation("");
      store.setOpenDialog(ModalNames.View);
      const message = error.response?.data?.title || error.message || "Failed to cancel request";
      store.setError?.(message);
      store.setReason("");
    },
  });

  const handleCancel = () => {
    if (isPending) return;
    if (!cancelId) return store.setError?.("Unable to cancel: Invalid request ID");

    if (!store.reason.trim()) {
      setErrorReason(fieldErrorMessage.reason.required);
    } else {
      cancelRequest();
      setErrorReason(null);
    }
  };

  const closeModal = () => {
    store.setOpenConfirmation("");
    store.setOpenDialog(ModalNames.View);
    store.setReason("");
    setErrorReason(null);
  };

  const { dateFrom = "", dateTo = "" } = currentItem.filing.dateFiled ?? {};
  const datePeriod = AbbreviatedMonthDateRange(dateFrom, dateTo);

  return (
    <Confirmation
      opened={opened}
      onClose={closeModal}
      variant="danger"
      title={title.cancelRequest}
      isLoading={isPending}
      yes={{
        onClick: handleCancel,
        title: actionBtn.confirm,
      }}
      no={{
        onClick: closeModal,
        title: actionBtn.back,
      }}>
      <Stack className="w-full h-full">
        <Details direction="row" label={placeholder.employeeName.label} value={properCase(store.singleItem.name)} />
        <Details direction="row" label={placeholder.cosPeriod.label} value={datePeriod} />
        <Details direction="row" label={placeholder.requestSchedule.label} value={currentItem.filing.requested.name} />
        <ScheduleField type={ScheduleType.TextField} form={store.singleItem.filing.requested.id} />
        <Details
          direction="row"
          label={placeholder.isRestDay.label}
          value={currentItem.filing.requested.isRestDay ? "Yes" : "No"}
        />
        <Details
          direction="row"
          label={placeholder.referenceNo.label}
          value={store.singleItem.filing.referenceNo ?? ""}
        />
        <TextArea
          withAsterisk
          label={placeholder.reason.label}
          placeholder={placeholder.reason.placeholder}
          value={store.reason}
          error={errorReason}
          onChange={(event) => {
            const value = event.target.value;
            store.setReason(value);
            if (value.trim()) {
              setErrorReason(null);
            }
          }}
          onBlur={() => store.setReason(store.reason.trim())}
        />
      </Stack>
    </Confirmation>
  );
}
