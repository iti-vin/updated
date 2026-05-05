/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Mantine Modules

import { queryClient } from "@/services/client";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { countFilingsByError } from "@shared/utils/Errors";

import Confirmation from "@shared/ui/modals/confirmation";
import { ModalNames } from "@shared/assets/enums/Modal";
import useLeaveStore from "../../../store/LeaveStore";
import { BatchResponse } from "@shared/assets/types/Batch";
import { useBatchAlert } from "@shared/hooks/useBatchAlert";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useBatchEndorseLeave } from "../../../hooks/useMutation";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { Stack } from "@mantine/core";
import { TextArea } from "@shared/components";
import { BatchDataFiling } from "@shared/assets/values/Batch";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { MonthDateSameDay } from "@shared/utils/DateTimeUtils";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened">>;

export default function BatchEndorse({ opened }: RequiredModalProps) {
  const {
    selectedRecords,
    setWarning,
    setSuccess,
    setOpenAlert,
    setOpenDialog,
    setSelectedRecords,
    setOpenConfirmation,
  } = useLeaveStore();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const { triggerAlert } = useBatchAlert({ setSuccess, setWarning });

  const onHandleSuccess = (data: BatchResponse) => {
    queryClient.refetchQueries({ queryKey: ["leave_reviewal_filed"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "fillings"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "reviewal"] });
    setOpenDialog(ModalNames.Empty);
    const successfulFilings = countFilingsByError({ filings: data.filings, success: true });
    const failedFilings = countFilingsByError({ filings: data.filings, success: false });
    setReason("");

    triggerAlert({
      successfulFilings,
      failedFilings,
      onSuccess: () => {
        setOpenConfirmation(ModalNames.Empty);
        setOpenAlert(ModalNames.BatchEndorse);
      },
    });
  };

  const formData = new FormData();
  const updatedSelectedRecords = selectedRecords.map((item) => {
    const dateFiled = MonthDateSameDay(item.filing.dateFiled.dateFrom, item.filing.dateFiled.dateTo);
    const generatedEditLog = generateHistoryItem(reason, formatName, "BatchEndorse", dateFiled);
    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, BatchDataFiling(updatedSelectedRecords));
  const { mutate: batchEndorseLV, isPending } = useBatchEndorseLeave({
    formData: formData,
    onSuccess: (data) => onHandleSuccess(data!),
  });

  const onHandleEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      batchEndorseLV();
    }
  };

  const onHandleDiscard = () => {
    setOpenConfirmation(ModalNames.Empty);
    setSelectedRecords([]);
    setReason("");
    setErrorReason("");
  };

  const onHandleClose = () => {
    setOpenConfirmation(ModalNames.Empty);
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
          A total of {selectedRecords.length > 1 ? "these" : "this"} selected{" "}
          <span className="font-semibold">
            {(() => {
              const grouped = selectedRecords.reduce<Record<string, number>>((acc, item) => {
                const name = item.filing.leaveParameter.name;
                acc[name] = (acc[name] || 0) + 1;
                return acc;
              }, {});

              const summary = Object.entries(grouped)
                .map(([name, count]) => `${count} ${name}`)
                .join(", ");

              return <>({summary})</>;
            })()}{" "}
          </span>{" "}
          selected request will be endorsed. <br /> Once confirmed, they will be sent for approval.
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
            error={errorReason}
            onChange={(event) => {
              const value = event.target.value;
              setReason(value);
              if (value.trim()) {
                setErrorReason(null);
              }
            }}
            className="w-full"
            style={{ label: { color: "#6d6d6d", fontSize: "14px" } }}
          />
        </Stack>
      }
      yes={{ onClick: onHandleEndorse, title: "Confirm" }}
      no={{ onClick: onHandleDiscard, title: "Discard" }}
    />
  );
}
