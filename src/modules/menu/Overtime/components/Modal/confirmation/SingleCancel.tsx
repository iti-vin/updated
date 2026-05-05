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
import { useSingleCancelOT } from "../../../api/mutation";
import { SingleDataOvertime } from "../../../assets/Values";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { TextArea } from "@shared/components";
import { useState } from "react";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useProfileQuery } from "@shared/api/lookups";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened" | "panel">>;

export default function CancelConfirmation({ opened, panel }: RequiredModalProps) {
  const [reason, setReason] = useState<string>("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { singleItem, viewDetailsActiveTab, setFiles, setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog } =
    useOvertimeStore();

  const onHandleBack = () => {
    setReason("");
    setErrorReason("");
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, {
      viewItems: singleItem,
      tab: viewDetailsActiveTab,
    });
    setReason("");
  };

  const triggerSuccess = () => {
    const queryKey = queryKeyMap("overtime")[panel];
    if (queryKey) queryClient.invalidateQueries({ queryKey });
    queryClient.invalidateQueries({ queryKey: ["overtime", "details"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_off_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_off_date"] });
    queryClient.refetchQueries({ queryKey: ["overtime_approval_filed"] });
    queryClient.refetchQueries({ queryKey: ["overtime_reviewal_filed"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleCancel);
    setReason("");
  };
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const dateToHistory = DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled!);
  const formData = new FormData();
  const generateEditLog = generateHistoryItem(reason, formatName, "Cancelled", dateToHistory);
  const editLog = appendHistoryItem(singleItem.editLog!, generateEditLog);
  appendFormData(formData, {
    ...SingleDataOvertime(singleItem),
    ShiftType: {
      ShiftType: singleItem.filing.shiftSchedule.shiftType.shiftType,
      ShiftTypeId: singleItem.filing.shiftSchedule.shiftType.shiftTypeId,
    },
    EditLog: editLog,
  });

  const { mutate: singleCancelOvertime, isPending } = useSingleCancelOT({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleCancel = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
      setFiles("edit", []);
    } else {
      setFiles("edit", []);
      setErrorReason(null);
      singleCancelOvertime();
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
          value={DateTimeUtils.getTimeRange(singleItem.filing.requested.dateFrom!, singleItem.filing.requested.dateTo!)}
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
