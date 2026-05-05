/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { queryClient } from "@/services/client";
import { ModalProps } from "@shared/assets/types/Modal";
import { countFilingsByError } from "@shared/utils/Errors";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { BatchResponse } from "@shared/assets/types/Batch";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useOfficialBusinessStore } from "../../../store";
import { useBatchEndorseOfficialBusiness } from "../../../api/mutation";
import { useBatchAlert } from "@shared/hooks/useBatchAlert";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { Stack } from "@mantine/core";
import { TextArea } from "@shared/components";
import { BatchDataFiling } from "@shared/assets/values/Batch";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { MonthDateSameDay } from "@shared/utils/DateTimeUtils";

export default function BatchEndorse({ opened, onClose }: ModalProps) {
  const { selectedRecords, setWarning, setSuccess, setOpenAlert, setSelectedRecords, setOpenConfirmation } =
    useOfficialBusinessStore();
  const { triggerAlert } = useBatchAlert({ setSuccess, setWarning });
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const onHandleSuccess = (data: BatchResponse) => {
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "reviewal"] });
    queryClient.refetchQueries({ queryKey: ["ob_reviewal_filed"] });
    setOpenConfirmation(ModalNames.Empty);
    const successfulFilings = countFilingsByError({ filings: data.filings, success: true });
    const failedFilings = countFilingsByError({ filings: data.filings, success: false });
    setReason("");

    triggerAlert({
      successfulFilings,
      failedFilings,
      onSuccess: () => {
        setOpenAlert(ModalNames.BatchEndorse);
      },
    });
  };

  const formData = new FormData();
  const updatedSelectedRecords = selectedRecords.map((item) => {
    const dateToHistory = MonthDateSameDay(item.filing.dateRange.dateFrom, item.filing.dateRange.dateTo);
    const generatedEditLog = generateHistoryItem(reason, formatName, "BatchEndorse", dateToHistory);
    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));
  const { mutate: batchEndorseOB, isPending } = useBatchEndorseOfficialBusiness({
    formData: formData,
    onSuccess: (data) => onHandleSuccess(data!),
  });

  const handleEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      batchEndorseOB();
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
      title="Batch Endorse?"
      isLoading={isPending}
      description={
        <div className="text-center">
          A total of <span className="font-semibold"> {selectedRecords.length} selected </span>
          request will be endorsed. Once confirmed, they will be sent for approval.
        </div>
      }
      children={
        <Stack className="w-full h-full gap-2">
          <TextArea
            withAsterisk
            rows={3}
            name={placeholder.reason.name}
            label={placeholder.reason.label}
            value={reason}
            className="w-full"
            error={errorReason}
            onChange={(event) => {
              const value = event.target.value;
              setReason(value);
              if (value.trim()) {
                setErrorReason(null);
              }
            }}
            styles={{ label: { color: "#6d6d6d", fontSize: "14px" } }}
          />
        </Stack>
      }
      yes={{ onClick: handleEndorse, title: "Confirm" }}
      no={{ onClick: onHandleDiscard, title: "Discard" }}
    />
  );
}
