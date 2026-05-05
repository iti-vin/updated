/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ModalProps } from "@shared/assets/types/Modal";
import { useCTOStore } from "../../../store";
import Confirmation from "@shared/ui/modals/confirmation";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { Stack } from "@mantine/core";
import { TextArea } from "@shared/components";
import { CTOServices } from "../../../services/api";
import { useMutation } from "@tanstack/react-query";
import { useBatchAlert } from "@shared/hooks/useBatchAlert";
import { countFilingsByError } from "@shared/utils/Errors";
import { ModalNames } from "@shared/assets/enums/Modal";
import { queryClient } from "@/services/client";
import { BatchDataFiling } from "@shared/assets/values/Batch";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { MonthDateSameDay } from "@shared/utils/DateTimeUtils";

export default function BatchEndorse({ opened, onClose, buttonClose }: ModalProps) {
  const { selectedRecords, setSelectedRecords, setSuccess, setWarning, setOpenAlert, setOpenConfirmation } =
    useCTOStore();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const handleBatchEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      batchEndorseCTO();
    }
  };

  let formData = new FormData();
  const updatedSelectedRecords = selectedRecords.map((item) => {
    const dateFiled = MonthDateSameDay(item.filing.dateFiled.dateFrom, item.filing.dateFiled.dateTo);
    const generatedEditLog = generateHistoryItem(reason, formatName, "BatchEndorse", dateFiled);

    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));

  const { triggerAlert } = useBatchAlert({ setSuccess, setWarning });
  const { mutate: batchEndorseCTO, isPending } = useMutation({
    mutationFn: async () => {
      return CTOServices.batchEndorseCTO(formData);
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["cto", "reviewal"] });
      queryClient.invalidateQueries({ queryKey: ["cto", "request"] });
      queryClient.invalidateQueries({ queryKey: ["cto", "filings"] });
      queryClient.invalidateQueries({ queryKey: ["cto", "approval"] });
      queryClient.refetchQueries({ queryKey: ["cto_reviewal_filed"] });
      setOpenConfirmation("");
      const successfulFilings = countFilingsByError({ filings: data.filings, success: true });
      const failedFilings = countFilingsByError({ filings: data.filings, success: false });
      setReason("");
      setErrorReason("");

      triggerAlert({
        successfulFilings,
        failedFilings,
        onSuccess: () => {
          setOpenConfirmation(ModalNames.Empty);
          setOpenAlert(ModalNames.BatchEndorse);
        },
      });
    },
  });

  const onHandleDiscard = () => {
    buttonClose!();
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
      isLoading={isPending}
      onClose={onHandleClose}
      variant="warning"
      title="Batch Endorse?"
      description={
        <div className="text-center">
          A total of <span className="font-semibold"> {selectedRecords.length} selected</span> request will be endorsed.
          Once confirmed, they will be sent for approval.
        </div>
      }
      children={
        <Stack className="w-full h-full gap-2">
          <TextArea
            rows={3}
            label="Reason"
            withAsterisk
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
      yes={{ onClick: handleBatchEndorse, title: "Confirm" }}
      no={{ onClick: onHandleDiscard, title: "Discard" }}
    />
  );
}
