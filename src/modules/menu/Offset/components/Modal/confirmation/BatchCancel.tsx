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
import { BatchDataFiling } from "@shared/assets/values/Batch";

import { useOffsetStore } from "../../../store";
import { useBatchCancelOFF } from "../../../api/mutation";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { Stack } from "@mantine/core";
import { TextArea } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
interface BatchInterface {
  opened: boolean;
  onClose: () => void;
  buttonClose: () => void;
}

export default function BatchCancel({ opened, onClose, buttonClose }: BatchInterface) {
  const { setOpenConfirmation, setSuccess, setWarning, setOpenAlert, selectedRecords, setSelectedRecords } =
    useOffsetStore();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);

  const { triggerAlert } = useBatchAlert({ setSuccess, setWarning });

  const onHandleSuccess = (data: BatchResponse) => {
    queryClient.invalidateQueries({ queryKey: ["offset"] });
    queryClient.refetchQueries({ queryKey: ["offset_approval_filed"] });
    queryClient.refetchQueries({ queryKey: ["offset_reviewal_filed"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "details"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "request"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_off_date"] });
    setOpenConfirmation(ModalNames.Empty);
    const successfulFilings = countFilingsByError({ filings: data.filings, success: true });
    const failedFilings = countFilingsByError({ filings: data.filings, success: false });
    setReason("");

    triggerAlert({
      successfulFilings,
      failedFilings,
      action: "cancelled",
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
    const dateFiled = DateTimeUtils.getIsoDateWord(String(item.filing.dateFiled));
    const generatedEditLog = generateHistoryItem(reason, formatName, "BatchCancel", dateFiled);
    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));
  const { mutate: batchCancelOff, isPending } = useBatchCancelOFF({
    formData: formData,
    onSuccess: (data) => onHandleSuccess(data!),
  });

  const onHandleCancel = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      batchCancelOff();
    }
  };

  const onHandleDiscard = () => {
    buttonClose();
    setReason("");
    setErrorReason("");
  };

  const onHandleClose = () => {
    setSelectedRecords([]);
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
          A total of{" "}
          <b>
            {selectedRecords.length} selected request{selectedRecords.length > 1 ? "s" : ""}{" "}
          </b>{" "}
          will be canceled. This action cannot be undone.
        </div>
      }
      children={
        <Stack className="w-full h-full gap-2">
          <TextArea
            required
            rows={3}
            name="Reason"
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
            styles={{ label: { color: "#6d6d6d", fontSize: "14px" } }}
          />
        </Stack>
      }
      yes={{ onClick: onHandleCancel, title: "Confirm" }}
      no={{ onClick: onHandleDiscard, title: "Discard" }}
    />
  );
}
