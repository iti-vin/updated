/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { CancelMissedLog } from "@/modules/menu/MissedLog/assets/Values";
import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { queryClient } from "@/services/client";
import { ModalProps, Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useSingleCancelMissedLog } from "../../../api/mutation";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useState } from "react";
import { TextArea } from "@shared/components";
import { placeholder } from "shared/assets/data/placeholder.json";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";

export default function SummaryCancel({ opened, onClose }: ModalProps) {
  const { viewDetailsActiveTab, singleItem, setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog, ...store } =
    useMissedLogStore();
  const [errorReason, setErrorReason] = useState<string | null>(null);

  const formData = new FormData();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const dateFiled = DateTimeUtils.getIsoDateWord(String(singleItem.filing.dateFiled));

  const generateEditLog = generateHistoryItem(store.reason, formatName, "Cancelled", String(dateFiled));
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...CancelMissedLog(singleItem),
    EditLog: editLog,
  });

  const onHandleSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["missedLog"] });
    queryClient.refetchQueries({ queryKey: ["ml_approval_filed"] });
    queryClient.refetchQueries({ queryKey: ["ml_reviewal_filed"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleCancel);
    store.setReason("");
  };

  const { mutate: singleCancel, isPending } = useSingleCancelMissedLog({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: onHandleSuccess,
  });

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, { viewItems: singleItem, tab: viewDetailsActiveTab });
    onClose();
    setErrorReason(null);
    store.setReason("");
  };

  const onHandleCancel = () => {
    if (!store.reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleCancel();
    }
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="danger"
      title="Cancel Request?"
      isLoading={isPending}
      yes={{ onClick: onHandleCancel, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Back" }}>
      <Stack className="w-full h-full gap-2">
        <Details
          direction="row"
          label={placeholder.employeeName.label}
          value={handleNameSuffixEmployee(singleItem.name)}
        />
        <Details
          direction="row"
          label={placeholder.missedLogDate.label}
          value={DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled!)}
        />
        <Details direction="row" label={placeholder.logType.label} value={singleItem.filing.logType.name!} />
        <Details
          direction="row"
          label={placeholder.logTime.label}
          value={DateTimeUtils.timeSecondsToUnits(singleItem.filing.timeInOut)}
        />
        <Details direction="row" label={placeholder.referenceNo.label} value={singleItem.filing.referenceNo} />

        <TextArea
          required
          label={placeholder.reason.label}
          rows={3}
          className="w-full"
          name={placeholder.reason.name}
          value={store.reason}
          error={errorReason}
          onChange={(event) => {
            const value = event.target.value;
            store.setReason(value);
            if (value.trim()) {
              setErrorReason(null);
            }
          }}
          classNames={{ input: "poppins" }}
          size="xs"
          styles={{ label: { color: "#6d6d6d", fontSize: "14px" } }}
        />
      </Stack>
    </Confirmation>
  );
}
