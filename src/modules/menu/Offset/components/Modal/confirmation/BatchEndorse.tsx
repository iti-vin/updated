/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { queryClient } from "@/services/client";

import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { countFilingsByError } from "@shared/utils/Errors";
import { BatchResponse } from "@shared/assets/types/Batch";
import { useBatchAlert } from "@shared/hooks/useBatchAlert";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { BatchDataFiling } from "@shared/assets/values/Batch";

import { useOffsetStore } from "../../../store";
import { useBatchEndorseOFF } from "../../../api/mutation";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useState } from "react";
import { Stack } from "@mantine/core";
import { TextArea } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";

export default function BatchEndorse({ opened, onClose, buttonClose }: ModalProps) {
  const { setOpenConfirmation, setSuccess, setWarning, setOpenAlert, selectedRecords, setSelectedRecords } =
    useOffsetStore();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { triggerAlert } = useBatchAlert({ setSuccess, setWarning });

  const onHandleSuccess = (data: BatchResponse) => {
    queryClient.invalidateQueries({ queryKey: ["offset", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "details"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "request"] });
    queryClient.refetchQueries({ queryKey: ["offset_reviewal_filed"] });
    queryClient.refetchQueries({ queryKey: ["offset_approval_filed"] });
    setOpenConfirmation(ModalNames.Empty);
    const successfulFilings = countFilingsByError({ filings: data.filings, success: true });
    const failedFilings = countFilingsByError({ filings: data.filings, success: false });
    setReason("");

    triggerAlert({
      successfulFilings,
      failedFilings,
      action: "endorsed",
      onSuccess: () => {
        setOpenConfirmation(ModalNames.Empty);
        setOpenAlert(ModalNames.BatchEndorse);
      },
    });
  };

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const formData = new FormData();
  const updatedSelectedRecords = selectedRecords.map((item) => {
    const dateFiled = DateTimeUtils.getIsoDateWord(String(item.filing.dateFiled));
    const generatedEditLog = generateHistoryItem(reason, formatName, "BatchEndorse", dateFiled);
    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));
  const { mutate: batchEndorseOff, isPending } = useBatchEndorseOFF({
    formData: formData,
    onSuccess: (data) => {
      onHandleSuccess(data!);
    },
  });

  const onHandleEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      batchEndorseOff();
    }
  };

  const onHandleDiscard = () => {
    buttonClose!();
    setReason("");
  };

  const onHandleClose = () => {
    onClose();
    setReason("");
    setSelectedRecords([]);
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
          A total of{" "}
          <b>
            {selectedRecords.length} selected request{selectedRecords.length > 1 ? "s" : ""}{" "}
          </b>{" "}
          will be endorse. Once confirmed, they will be sent for approval
        </div>
      }
      children={
        <Stack className="w-full h-full gap-2">
          <TextArea
            required
            rows={3}
            name="Reason"
            label="Reason"
            placeholder="Enter a Reason"
            value={reason}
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
      yes={{ onClick: onHandleEndorse, title: "Confirm" }}
      no={{ onClick: onHandleDiscard, title: "Discard" }}
    />
  );
}
