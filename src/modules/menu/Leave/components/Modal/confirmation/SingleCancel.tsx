/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useState } from "react";
import { Stack } from "@mantine/core";

import { queryClient } from "@/services/client";

import { TextArea } from "@shared/components";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";

import useLeaveStore from "../../../store/LeaveStore";
import { queryKeyMap } from "../../../utils/queryKeyMap";
import { ApproveEndorseData } from "../../../models/request";
import { useSingleCancelLeave } from "../../../hooks/useMutation";
import { handleFormatName, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";
import { DashboardQueryKey } from "@/modules/main/Dashboard/hooks/query";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened" | "panel">>;

export default function CancelConfirmation({ opened, panel }: RequiredModalProps) {
  const {
    viewDetailsActiveTab,
    singleItem,
    setViewDetailsOpenDialog,
    setOpenConfirmation,
    setOpenAlert,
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
    const queryKey = queryKeyMap("leave")[panel];
    if (queryKey) {
      queryClient.invalidateQueries({ queryKey: queryKey });
      queryClient.invalidateQueries({ queryKey: ["leaveBalances"] });
    }
    queryClient.refetchQueries({ queryKey: ["leave_reviewal_filed"] });
    queryClient.refetchQueries({ queryKey: ["leave_approval_filed"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "fillings"] });
    queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    queryClient.invalidateQueries({ queryKey: [DashboardQueryKey.LeaveBalance] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleCancel);
    setReason("");
    setSelectedRecords([]);
  };

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const dateFiled = MonthDateSameDay(singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo);

  let formData = new FormData();
  const generateEditLog = generateHistoryItem(reason, formatName, "Cancelled", dateFiled);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...ApproveEndorseData(singleItem),
    EditLog: editLog,
  });

  const { mutate: singleCancel, isPending } = useSingleCancelLeave({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleCancel = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleCancel();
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
      variant="danger"
      title="Cancel Request?"
      isLoading={isPending}
      yes={{ onClick: onHandleCancel, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Back" }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label="Employee Name: " value={handleNameSuffixEmployee(singleItem.name)} />
        <Details
          direction="row"
          label="Leave Period:"
          value={DateTimeUtils.toDateRange(singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo)}
        />
        <Details direction="row" label="Leave Type:" value={toTitleCase(singleItem.filing.leaveParameter.name)} />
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
