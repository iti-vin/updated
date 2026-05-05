/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { queryClient } from "@/services/client";

import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { countFilingsByError } from "@shared/utils/Errors";
import { BatchResponse } from "@shared/assets/types/Batch";
import { useBatchAlert } from "@shared/hooks/useBatchAlert";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useOfficialBusinessStore } from "../../../store";
import { useBatchCancelOfficialBusiness } from "../../../api/mutation";
import { Stack } from "@mantine/core";
import { TextArea } from "@shared/components";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { BatchDataFiling } from "@shared/assets/values/Batch";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { ModalProps } from "@shared/assets/types/Modal";

export default function BatchCancel({ opened, onClose }: ModalProps) {
  const [reason, setReason] = useState<string>("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { selectedRecords, setWarning, setSuccess, setOpenAlert, setSelectedRecords, setOpenConfirmation } =
    useOfficialBusinessStore();
  const { triggerAlert } = useBatchAlert({ setSuccess, setWarning });
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const onHandleSuccess = (data: BatchResponse) => {
    queryClient.invalidateQueries({ queryKey: ["officialBusiness"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_off_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_off_date"] });
    queryClient.refetchQueries({ queryKey: ["ob_approval_filed"] });
    queryClient.refetchQueries({ queryKey: ["ob_reviewal_filed"] });
    setOpenConfirmation(ModalNames.Empty);
    const successfulFilings = countFilingsByError({ filings: data.filings, success: true });
    const failedFilings = countFilingsByError({ filings: data.filings, success: false });
    setReason("");

    triggerAlert({
      successfulFilings,
      failedFilings,
      onSuccess: () => {
        setOpenAlert(ModalNames.BatchCancel);
      },
    });
  };

  const formData = new FormData();
  const updatedSelectedRecords = selectedRecords.map((item) => {
    const dateToHistory = MonthDateSameDay(item.filing.dateRange.dateFrom, item.filing.dateRange.dateTo);
    const generatedEditLog = generateHistoryItem(reason, formatName, "BatchCancel", dateToHistory);
    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));
  const { mutate: batchCancelOB, isPending } = useBatchCancelOfficialBusiness({
    formData: formData,
    onSuccess: (data) => onHandleSuccess(data!),
  });

  const handleCancel = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      batchCancelOB();
    }
  };

  const onHandleDiscard = () => {
    setSelectedRecords([]);
    setReason("");
    setErrorReason("");
    onClose();
  };

  const onHandleClose = () => {
    onClose();
    setReason("");
    setErrorReason("");
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleClose}
      variant="warning"
      title="Batch Cancel?"
      isLoading={isPending}
      children={
        <Stack>
          <p className="text-center">
            A total of <span className="font-semibold"> {selectedRecords.length} selected </span>
            request will be canceled. This action cannot be undone.
          </p>

          <TextArea
            withAsterisk
            label={placeholder.reason.label}
            placeholder={placeholder.reason.placeholder}
            name={placeholder.reason.name}
            value={reason}
            error={errorReason}
            onChange={(event) => {
              const value = event.target.value;
              setReason(value);
              if (value.trim()) {
                setErrorReason(null);
              }
            }}
          />
        </Stack>
      }
      yes={{ onClick: handleCancel, title: "Confirm" }}
      no={{ onClick: onHandleDiscard!, title: "Discard" }}
    />
  );
}
