import { Stack } from "@mantine/core";
import { useChangeOfScheduleStore } from "../../../store";
import { BatchDataFiling } from "@shared/assets/values/Batch";
import { queryClient } from "@/services/client";
import Confirmation from "@shared/ui/modals/confirmation";
import { COS_QUERY_KEYS } from "../../../constant";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { TextArea } from "@shared/components";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalNames } from "@shared/assets/enums/Modal";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";
import { fieldErrorMessage } from "@shared/assets/data/error-messages.json";
import { useBatchApproveCOSMutation } from "../../../api/mutation";
import { getBatchFilingStatus } from "@shared/utils/batchFilingStatus";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";

export default function BatchApprove({ opened }: { opened: boolean }) {
  const {
    selectedRecords,
    setError,
    setWarning,
    setSuccess,
    setOpenAlert,
    setBatchCount,
    setOpenConfirmation,
    setSelectedRecords,
    ...props
  } = useChangeOfScheduleStore();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const [errorReason, setErrorReason] = useState<string | null>(null);

  let formData = new FormData();

  const updatedSelectedRecords = selectedRecords.map((item) => {
    const datePeriodFiled = AbbreviatedMonthDateRange(item.filing.dateFiled.dateFrom, item.filing.dateFiled.dateTo);

    const generatedEditLog = generateHistoryItem(props.reason, formatName, "BatchApprove", datePeriodFiled);

    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });

  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));

  const { mutate: batchApproveCos, isPending } = useBatchApproveCOSMutation({
    formData,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["cos"] });
      queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.BADGE_APPROVAL] });
      queryClient.invalidateQueries({ queryKey: [COS_QUERY_KEYS.APPROVAL] });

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
      } = getBatchFilingStatus(data!);

      setBatchCount(total);
      props.setBatchStatus(status);

      setSuccess("");
      setWarning("");

      if (isFailed) {
        setWarning(isMultipleFailed ? `${failedFilings} ${failedFilingLabel} failed to approve!` : "");
        setOpenAlert(ModalNames.BatchApprove);
        props.setReason("");
        return;
      }

      if (isPartial) {
        setSuccess(isMultipleSuccess ? `${successfulFilings} ${successFilingLabel} have been approved!` : "");
        setWarning(isMultipleFailed ? `${failedFilings} ${failedFilingLabel} failed to approve!` : "");
        setOpenAlert(ModalNames.BatchApprove);
        props.setReason("");
        return;
      }

      if (isSuccess) {
        setSuccess(isMultipleSuccess ? `${successfulFilings} ${successFilingLabel} have been approved!` : "");
        setOpenAlert(ModalNames.BatchApprove);
      }

      props.setReason("");
      setError("");
    },
  });

  const handleApprove = () => {
    if (isPending) return;

    if (!props.reason.trim()) {
      setErrorReason(fieldErrorMessage.reason.required);
      return;
    }

    setErrorReason(null);
    setBatchCount(selectedRecords.length);
    batchApproveCos();
  };

  const handleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    props.setReason("");
    setErrorReason(null);
  };

  const count = selectedRecords.length;
  const requestLabel = count > 1 ? "requests" : "request";

  return (
    <Confirmation
      title={title.batchApprove}
      opened={opened}
      variant="warning"
      onClose={handleBack}
      description={
        <div className="text-center">
          A total of{" "}
          <span className="font-semibold">
            {" "}
            {count} selected {requestLabel}
          </span>{" "}
          will be approved. Once confirmed, this action cannot be undone.
        </div>
      }
      children={
        <Stack className="w-full h-full gap-2">
          <TextArea
            rows={3}
            required
            label={placeholder.reason.label}
            placeholder={placeholder.reason.placeholder}
            value={props.reason}
            className="w-full"
            error={errorReason}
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
      yes={{ onClick: handleApprove, title: actionBtn.confirm }}
      no={{ onClick: handleBack, title: actionBtn.discard }}
    />
  );
}
