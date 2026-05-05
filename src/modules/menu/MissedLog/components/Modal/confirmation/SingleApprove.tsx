import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { queryClient } from "@/services/client";
import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useSingleApproveMissedLog } from "../../../api/mutation";
import { TextArea } from "@shared/components";
import { useState } from "react";
import { ApproveEndorseMissedLog } from "../../../assets/Values";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { placeholder } from "shared/assets/data/placeholder.json";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";

export default function SummaryApprove({ opened, onClose }: ModalProps) {
  const {
    viewDetailsActiveTab,
    setOpenConfirmation,
    setOpenAlert,
    setViewDetailsOpenDialog,
    setSelectedRecords,
    singleItem,
    ...store
  } = useMissedLogStore();

  const [errorReason, setErrorReason] = useState<string | null>(null);

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const dateFiled = DateTimeUtils.getIsoDateWord(String(singleItem.filing.dateFiled));

  const formData = new FormData();

  const generateEditLog = generateHistoryItem(store.reason, formatName, "Approved", dateFiled);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...ApproveEndorseMissedLog(singleItem),
    DepartmentId: singleItem.departmentId ?? 0,
    EditLog: editLog,
  });

  const onHandleSuccess = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleApprove);
    setSelectedRecords([]);
    queryClient.invalidateQueries({ queryKey: ["missedLog", "approval"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "details"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    queryClient.refetchQueries({ queryKey: ["ml_approval_filed"] });
    store.setReason("");
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, { viewItems: singleItem, tab: viewDetailsActiveTab });
    onClose();
    setErrorReason(null);
    store.setReason("");
  };

  const { mutate: approvedMissedLog, isPending } = useSingleApproveMissedLog({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: onHandleSuccess,
  });

  const onHandleApprove = () => {
    if (!store.reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      approvedMissedLog();
    }
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Approve Request?"
      isLoading={isPending}
      yes={{ onClick: onHandleApprove, title: "Confirm" }}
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
          value={store.reason || ""}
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
