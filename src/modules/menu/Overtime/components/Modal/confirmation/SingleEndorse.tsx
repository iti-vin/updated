/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { queryClient } from "@/services/client";
import { useOvertimeStore } from "../../../store";
import { useSingleEndorseOT } from "../../../api/mutation";
import { useState } from "react";
import { TextArea } from "@shared/components";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { SingleDataOvertime } from "../../../assets/Values";
import { useProfileQuery } from "@shared/api/lookups";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened">>;

export default function SingleEndorse({ opened }: RequiredModalProps) {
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

  const formData = new FormData();
  const dateToHistory = DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled!);

  const generateEditLog = generateHistoryItem(reason, formatName, "Reviewed", dateToHistory);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...SingleDataOvertime(singleItem),
    EditLog: editLog,
  });

  const triggerSuccess = () => {
    queryClient.refetchQueries({ queryKey: ["overtime_reviewal_filed"] });
    queryClient.invalidateQueries({ queryKey: ["overtime", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["overtime", "details"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleEndorse);
    setReason("");
  };

  const { mutate: singleEndorseOvertime, isPending } = useSingleEndorseOT({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleEndorseOvertime();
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
