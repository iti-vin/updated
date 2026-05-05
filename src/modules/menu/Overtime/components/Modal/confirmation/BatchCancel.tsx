/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { queryClient } from "@/services/client";

import { useOvertimeStore } from "../../../store";
import { useBatchCancelOT } from "../../../api/mutation";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { BatchResponse } from "@shared/assets/types/Batch";
import { countFilingsByError } from "@shared/utils/Errors";
import { useBatchAlert } from "@shared/hooks/useBatchAlert";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { Stack } from "@mantine/core";
import { TextArea } from "@shared/components";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { BatchDataFiling } from "@shared/assets/values/Batch";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

interface BatchInterface {
  opened: boolean;
  onClose: () => void;
  buttonClose: () => void;
}

export default function BatchCancel({ opened, onClose, buttonClose }: BatchInterface) {
  const [reason, setReason] = useState<string>("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { selectedRecords, setWarning, setSuccess, setOpenAlert, setSelectedRecords, setOpenConfirmation } =
    useOvertimeStore();

  const { triggerAlert } = useBatchAlert({ setSuccess, setWarning });

  const onHandleSuccess = (data: BatchResponse) => {
    queryClient.invalidateQueries({ queryKey: ["overtime", "approval"] });
    queryClient.invalidateQueries({ queryKey: ["overtime", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["overtime", "filings"] });
    queryClient.refetchQueries({ queryKey: ["overtime_approval_filed"] });
    queryClient.refetchQueries({ queryKey: ["overtime_reviewal_filed"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_off_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_off_date"] });
    setOpenConfirmation(ModalNames.Empty);
    const successfulFilings = countFilingsByError({ filings: data.filings, success: true });
    const failedFilings = countFilingsByError({ filings: data.filings, success: false });
    setReason("");

    triggerAlert({
      successfulFilings,
      failedFilings,
      onSuccess: () => {
        setOpenConfirmation(ModalNames.Empty);
        setOpenAlert(ModalNames.BatchCancel);
      },
    });
  };

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const formData = new FormData();
  const updatedSelectedRecords = selectedRecords.map((item) => {
    const dateToHistory = DateTimeUtils.getIsoDateWord(item.filing.dateFiled);
    const generatedEditLog = generateHistoryItem(reason, formatName, "BatchCancel", dateToHistory);
    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));
  const { mutate: batchCancelOT, isPending } = useBatchCancelOT({
    formData: formData,
    onSuccess: (data) => onHandleSuccess(data!),
  });

  const onHandleCancel = () => {
    if (reason.trim() === "") {
      setErrorReason("Reason is required");
      return;
    }
    setErrorReason(null);
    batchCancelOT();
  };

  const onHandleDiscard = () => {
    buttonClose();
    setSelectedRecords([]);
    setReason("");
    setErrorReason("");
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
      description={
        <div className="text-center">
          A total of <span className="font-semibold"> {selectedRecords.length} </span> selected requests will be
          cancelled. Once confirmed, this action cannot be undone.
        </div>
      }
      children={
        <Stack className="w-full h-full gap-2">
          <TextArea
            required
            rows={3}
            label="Reason"
            placeholder="Enter a Reason"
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
            style={{ label: { color: "#6d6d6d", fontSize: "14px" } }}
          />
        </Stack>
      }
      yes={{ onClick: onHandleCancel, title: "Confirm" }}
      no={{ onClick: onHandleDiscard, title: "Discard" }}
    />
  );
}
