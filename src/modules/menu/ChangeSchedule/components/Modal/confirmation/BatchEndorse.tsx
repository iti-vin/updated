import { useChangeOfScheduleStore } from "../../../store";
import { BatchDataFiling } from "@shared/assets/values/Batch";
import { queryClient } from "@/services/client";
import Confirmation from "@shared/ui/modals/confirmation";
import { COS_QUERY_KEYS } from "../../../constant";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { Stack } from "@mantine/core";
import { TextArea } from "@shared/components";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalNames } from "@shared/assets/enums/Modal";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";
import { fieldErrorMessage } from "@shared/assets/data/error-messages.json";
import { useBatchEndorseCOSMutation } from "../../../api/mutation";
import { BatchResponse } from "@shared/assets/types/Batch";
import { getBatchFilingStatus } from "@shared/utils/batchFilingStatus";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";

export default function BatchEndorse({ opened }: { opened: boolean }) {
  const {
    setOpenConfirmation,
    setSuccess,
    setWarning,
    setOpenAlert,
    setError,
    selectedRecords,
    setBatchCount,
    setSelectedRecords,
    ...props
  } = useChangeOfScheduleStore();
  const [errorReason, setErrorReason] = useState<string | null>(null);

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  let formData = new FormData();
  const updatedSelectedRecords = selectedRecords.map((item) => {
    const datePeriodFiled = AbbreviatedMonthDateRange(item.filing.dateFiled.dateFrom, item.filing.dateFiled.dateTo);
    const generatedEditLog = generateHistoryItem(props.reason, formatName, "BatchEndorse", datePeriodFiled);
    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));

  const onHandleSuccess = (data: BatchResponse) => {
    queryClient.invalidateQueries({ queryKey: [COS_QUERY_KEYS.REVIEWAL] });
    queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.BADGE_REVIEWAL] });
    queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.BADGE_APPROVAL] });
    queryClient.invalidateQueries({ queryKey: ["cos"] });

    setOpenConfirmation("");

    const {
      total,
      successfulFilings,
      failedFilings,
      isMultipleSuccess,
      isMultipleFailed,
      successFilingLabel,
      failedFilingLabel,
      status,
      isFailed,
      isPartial,
      isSuccess,
    } = getBatchFilingStatus(data);

    setBatchCount(total);
    props.setBatchStatus(status);

    if (isFailed) {
      setSuccess("");
      setWarning(isMultipleFailed ? `${failedFilings} ${failedFilingLabel} failed to endorse!` : "");
      setOpenAlert(ModalNames.BatchEndorse);
      props.setReason("");
      return;
    }

    if (isPartial) {
      setSuccess(isMultipleSuccess ? `${successfulFilings} ${successFilingLabel} have been endorsed!` : "");
      setWarning(isMultipleFailed ? `${failedFilings} ${failedFilingLabel} failed to endorse!` : "");
      setOpenAlert(ModalNames.BatchEndorse);
      props.setReason("");
      return;
    }

    if (isSuccess) {
      setSuccess(isMultipleSuccess ? `${successfulFilings} ${successFilingLabel} have been endorsed!` : "");
      setWarning("");
      setOpenAlert(ModalNames.BatchEndorse);
    }

    props.setReason("");
    setError("");
  };

  const { mutate: batchEndorse, isPending } = useBatchEndorseCOSMutation({
    formData: formData,
    onSuccess: (data) => onHandleSuccess(data!),
  });

  const handleEndorse = () => {
    if (isPending) return;

    if (!props.reason.trim()) {
      setErrorReason(fieldErrorMessage.reason.required);
      return;
    }

    setErrorReason(null);
    setBatchCount(selectedRecords.length);
    batchEndorse();
  };

  const handleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setErrorReason(null);
    props.setReason("");
  };

  const count = selectedRecords.length;
  const requestLabel = count > 1 ? "requests" : "request";

  return (
    <Confirmation
      opened={opened}
      onClose={handleBack}
      variant="warning"
      title={title.batchEndorse}
      description={
        <div className="text-center">
          A total of{" "}
          <span className="font-semibold">
            {" "}
            {count} selected {requestLabel}
          </span>{" "}
          will be endorsed. Once confirmed, they will be sent for approval.
        </div>
      }
      children={
        <Stack className="w-full h-full gap-2">
          <TextArea
            rows={3}
            label={placeholder.reason.label}
            required
            placeholder={placeholder.reason.placeholder}
            value={props.reason}
            error={errorReason}
            className="w-full"
            onChange={(event) => {
              const value = event.target.value;
              props.setReason(value);
              if (value.trim()) {
                setErrorReason(null);
              }
            }}
            onBlur={() => props.setReason(props.reason.trim())}
            style={{ label: { color: "#6d6d6d", fontSize: "14px" } }}
          />
        </Stack>
      }
      yes={{ onClick: handleEndorse, title: actionBtn.confirm }}
      no={{ onClick: handleBack, title: actionBtn.discard }}
    />
  );
}
