import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { queryClient } from "@/services/client";
import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useSingleEndorseMissedLog } from "../../../api/mutation";
import { useState } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { TextArea } from "@shared/components";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ApproveEndorseMissedLog } from "../../../assets/Values";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";

export default function SummaryEndorse({ opened, onClose }: ModalProps) {
  const { viewDetailsActiveTab, setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog, singleItem, ...store } =
    useMissedLogStore();

  const [errorReason, setErrorReason] = useState<string | null>(null);

  const formData = new FormData();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const dateFiled = DateTimeUtils.getIsoDateWord(String(singleItem.filing.dateFiled));

  const generateEditLog = generateHistoryItem(store.reason, formatName, "Reviewed", dateFiled);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...ApproveEndorseMissedLog(singleItem),
    EditLog: editLog,
  });

  const onHandleSuccess = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleEndorse);
    queryClient.invalidateQueries({ queryKey: ["missedLog", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "details"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    queryClient.refetchQueries({ queryKey: ["ml_reviewal_filed"] });
    store.setReason("");
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, { viewItems: singleItem, tab: viewDetailsActiveTab });
    onClose();
    setErrorReason(null);
    store.setReason("");
  };

  const { mutate: endorseMissedLog, isPending } = useSingleEndorseMissedLog({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: onHandleSuccess,
  });

  const onHandleEndorse = () => {
    if (!store.reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      endorseMissedLog();
    }
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Endorse Request?"
      isLoading={isPending}
      yes={{ onClick: onHandleEndorse, title: "Confirm" }}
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
        <Details direction="row" label={placeholder.logTime.label} value={singleItem.filing.logType.name!} />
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
