/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Mantine Modules
import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { queryClient } from "@/services/client";
import { BatchMissedLog } from "@/modules/menu/MissedLog/assets/Values";
import Confirmation from "@shared/ui/modals/confirmation";
import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useBatchCancelMissedLog } from "../../../api/mutation";
import { BatchMissedLogI } from "../../../assets/types";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { TextArea } from "@shared/components";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

interface Props {
  opened: boolean;
}

export default function BatchCancel({ opened }: Props) {
  const { selectedRecords, setWarning, setSuccess, setOpenAlert, setOpenConfirmation, ...store } = useMissedLogStore();

  const [errorReason, setErrorReason] = useState<string | null>(null);

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const onHandleSuccess = (data: BatchMissedLogI) => {
    queryClient.refetchQueries({ queryKey: ["ml_approval_filed"] });
    queryClient.refetchQueries({ queryKey: ["ml_reviewal_filed"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "approval"] });
    store.setReason("");
    const successfulFilings = data.filings.filter(
      (filing: { errors: string | any[] }) => filing.errors.length === 0
    ).length;
    const failedFilings = data.filings.filter((filing: { errors: string | any[] }) => filing.errors.length > 0).length;
    setOpenConfirmation(ModalNames.Empty);

    const added = () => {
      let text: string;
      if (failedFilings != 0) {
        text = `and ${failedFilings} filings doesn't`;
      } else text = "";

      return text;
    };
    if (successfulFilings >= 1) {
      setOpenAlert(ModalNames.BatchCancel);
      setSuccess(`${successfulFilings} filing${failedFilings > 1 ? "s" : ""} has been canceled!  ${added()}`);
    }
    if (failedFilings >= 1) {
      setWarning(`${failedFilings} filing${failedFilings > 1 ? "s" : ""} failed to canceled!`);
    }
  };

  const formData = new FormData();
  const updatedSelectedRecords = selectedRecords.map((item) => {
    const dateFiled = DateTimeUtils.getIsoDateWord(String(item.filing.dateFiled));
    const generatedEditLog = generateHistoryItem(store.reason, formatName, "BatchCancel", dateFiled);
    return { ...item, editLog: appendHistoryItem(item.editLog, generatedEditLog) };
  });
  appendFormData(formData, { ...BatchMissedLog(updatedSelectedRecords) });
  const { mutate: batchCancelMissedLog, isPending } = useBatchCancelMissedLog({
    formData: formData,
    onSuccess: (data) => onHandleSuccess(data!),
  });

  const onHandleCancel = () => {
    if (!store.reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      batchCancelMissedLog();
    }
  };

  const onCloseConfirmation = () => {
    setOpenConfirmation(ModalNames.Empty);
    setErrorReason(null);
    store.setReason("");
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onCloseConfirmation}
      variant="warning"
      title="Batch Cancel?"
      isLoading={isPending}
      description={
        <div className="text-center">
          A total of <span className="font-semibold"> {selectedRecords.length} selected </span> request will be
          cancelled. Once confirmed, this action cannot be undone.
        </div>
      }
      children={
        <Stack className="w-full h-full gap-2">
          <TextArea
            required
            rows={3}
            className="w-full"
            name={placeholder.reason.name}
            label={placeholder.reason.label}
            placeholder={placeholder.reason.placeholder}
            value={store.reason}
            error={errorReason}
            onChange={(event) => {
              const value = event.target.value;
              store.setReason(value);
              if (!value.trim()) {
                setErrorReason(null);
              }
            }}
            classNames={{ input: "poppins" }}
            size="xs"
            styles={{ label: { color: "#6d6d6d", fontSize: "14px" } }}
          />
        </Stack>
      }
      yes={{ onClick: onHandleCancel, title: "Confirm" }}
      no={{ onClick: onCloseConfirmation, title: "Discard" }}
    />
  );
}
