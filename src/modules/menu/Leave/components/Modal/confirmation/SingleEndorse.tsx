/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { queryClient } from "@/services/client";

import { ApplicationModalProps } from "@shared/assets/types/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { ModalNames } from "@shared/assets/enums/Modal";
import useLeaveStore from "../../../store/LeaveStore";
import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { useSingleEndorseLeave } from "../../../hooks/useMutation";
import { TextArea } from "@shared/components";
import { useState } from "react";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { ApproveEndorseData } from "../../../models/request";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened">>;

export default function SingleEndorse({ opened }: RequiredModalProps) {
  const {
    viewDetailsActiveTab,
    singleItem,
    setOpenConfirmation,
    setOpenAlert,
    setViewDetailsOpenDialog,
    setSelectedRecords,
  } = useLeaveStore();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, { viewItems: singleItem, tab: viewDetailsActiveTab });
    setReason("");
    setErrorReason("");
  };

  const triggerSuccess = () => {
    queryClient.refetchQueries({ queryKey: ["leave_reviewal_filed"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "details"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "fillings"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleEndorse);
    setReason("");
    setSelectedRecords([]);
  };

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const dateFiled = MonthDateSameDay(singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo);

  let formData = new FormData();
  const generateEditLog = generateHistoryItem(reason, formatName, "Reviewed", dateFiled);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...ApproveEndorseData(singleItem),
    EditLog: editLog,
  });

  const { mutate: singleEndorseLeave, isPending } = useSingleEndorseLeave({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleEndorseLeave();
    }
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
      title="Endorse Request?"
      isLoading={isPending}
      yes={{ onClick: onHandleEndorse, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Back" }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label="Employee Name: " value={handleNameSuffixEmployee(singleItem.name)} />
        <Details
          direction="row"
          label="Leave Period:"
          value={DateTimeUtils.toDateRange(singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo)}
        />
        <Details direction="row" label="Leave Type:" value={singleItem.filing.leaveParameter.name} />
        <Details direction="row" label="Leave Option:" value={singleItem.filing.leaveOption.name} />
        <TextArea
          required
          label="Reason"
          rows={3}
          className="w-full"
          name="Reason"
          value={reason}
          error={errorReason}
          onChange={(event) => {
            const value = event.target.value;
            setReason(value);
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
