/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { queryKeyMap } from "@shared/utils/useQueryKeyMap";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { queryClient } from "@/services/client";
import { useOvertimeStore } from "../../../store";
import { useSingleApproveOT } from "../../../api/mutation";
import { useState } from "react";
import { TextArea } from "@shared/components";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { SingleDataOvertime } from "../../../assets/Values";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useProfileQuery } from "@shared/api/lookups";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened" | "panel">>;

export default function SingleApprove({ opened, panel }: RequiredModalProps) {
  const [reason, setReason] = useState<string>("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { singleItem, viewDetailsActiveTab, setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog } =
    useOvertimeStore();

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, {
      viewItems: singleItem,
      tab: viewDetailsActiveTab,
    });
    setReason("");
    setErrorReason("");
  };

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const dateToHistory = DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled!);
  const formData = new FormData();
  const generateEditLog = generateHistoryItem(reason, formatName, "Approved", dateToHistory);
  const editLog = appendHistoryItem(singleItem.editLog!, generateEditLog);
  appendFormData(formData, {
    ...SingleDataOvertime(singleItem),
    CancelledRequest: {
      Id: singleItem.filing.cancelled?.id! ?? 0,
      Name: singleItem.filing.cancelled?.name! ?? "null",
      Date: singleItem.filing.cancelled?.date! ?? new Date().toISOString(),
    },
    ApprovedRequest: {
      Id: singleItem.filing.approved?.id! ?? 0,
      Name: singleItem.filing.approved?.name! ?? "null",
      Date: singleItem.filing.approved?.date! ?? new Date().toISOString(),
    },
    ReviewedRequest: {
      Id: singleItem.filing.reviewed?.id! ?? 0,
      Name: singleItem.filing.reviewed?.name! ?? "null",
      Date: singleItem.filing.reviewed?.date! ?? new Date().toISOString(),
    },
    EditLog: editLog,
  });

  const triggerSuccess = () => {
    const queryKey = queryKeyMap("overtime")[panel];
    if (queryKey) queryClient.invalidateQueries({ queryKey });
    queryClient.refetchQueries({ queryKey: ["overtime_approval_filed"] });
    queryClient.invalidateQueries({ queryKey: ["overtime", "request"] });
    queryClient.invalidateQueries({ queryKey: ["overtime", "details"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleApprove);
    setReason("");
  };

  const { mutate: singleApproveOvertime, isPending } = useSingleApproveOT({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleApprove = () => {
    if (reason.trim() === "") {
      setErrorReason("Reason is required");
      return;
    }
    setErrorReason(null);
    singleApproveOvertime();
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
      title="Approve Request?"
      isLoading={isPending}
      yes={{ onClick: onHandleApprove, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Back" }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label="Employee Name:" value={handleNameSuffixEmployee(singleItem.name)} />
        <Details
          direction="row"
          label="Overtime Date:"
          value={DateTimeUtils.getIsoDateFullWord(singleItem.filing.shiftSchedule.date)}
        />
        <Details direction="row" label="Shift" value={singleItem.filing.shiftSchedule.name} />
        <Details
          direction="row"
          label="Actual OT In and Actual OT Out:"
          value={DateTimeUtils.getTimeRange(singleItem.filing.actual.dateFrom, singleItem.filing.actual.dateTo)}
        />
        <Details
          direction="row"
          label="OT From and OT To:"
          value={DateTimeUtils.getTimeRange(singleItem.filing.requested.dateFrom, singleItem.filing.requested.dateTo)}
        />
        <Details direction="row" label="Reference No.:" value={singleItem.filing.referenceNo} />
        <TextArea
          withAsterisk
          label="Reason"
          placeholder="Enter a reason"
          value={reason}
          error={errorReason}
          onChange={(event) => {
            const value = event.target.value;
            setReason(value);
            if (value.trim()) {
              setErrorReason(null);
            }
          }}
          styles={{ label: { color: "#6d6d6d", fontSize: "14px" }, input: { fontSize: "14px" } }}
        />
      </Stack>
    </Confirmation>
  );
}
