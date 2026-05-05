/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { useState } from "react";
import { Stack } from "@mantine/core";

import { queryClient } from "@/services/client";

import { TextArea } from "@shared/components";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { queryKeyMap } from "@shared/utils/useQueryKeyMap";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";

import { useOffsetStore } from "../../../store";
import { SingleDataOffset } from "../../../assets/Values";
import { useSingleCancelOFF } from "../../../api/mutation";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened" | "panel">>;

export default function OffsetSingleCancelSummary({ panel, opened }: RequiredModalProps) {
  const { viewDetailsActiveTab, singleItem, setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog, setFiles } =
    useOffsetStore();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const dateFiled = DateTimeUtils.getIsoDateWord(String(singleItem.filing.dateFiled));
  const formData = new FormData();
  const generateEditLog = generateHistoryItem(reason, formatName, "Cancelled", dateFiled);
  const editLog = appendHistoryItem(singleItem.editLog!, generateEditLog);
  appendFormData(formData, {
    ...SingleDataOffset(singleItem),
    EditLog: editLog,
  });

  const triggerSuccess = () => {
    const queryKey = queryKeyMap("offset")[panel];
    if (queryKey) queryClient.invalidateQueries({ queryKey });
    queryClient.invalidateQueries({ queryKey: ["offset", "details"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "request"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "filings"] });
    queryClient.refetchQueries({ queryKey: ["offset_approval_filed"] });
    queryClient.refetchQueries({ queryKey: ["offset_reviewal_filed"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_off_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_off_date"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleCancel);
    setReason("");
    setErrorReason("");
  };

  const { mutate: singleCancelOffset, isPending } = useSingleCancelOFF({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, {
      viewItems: singleItem,
      tab: viewDetailsActiveTab,
    });
    setReason("");
    setErrorReason("");
  };

  const onHandleCancel = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
      setFiles("edit", []);
    } else {
      setFiles("edit", []);
      setErrorReason(null);
      singleCancelOffset();
    }
  };

  const onHandleClose = () => {
    setOpenConfirmation(ModalNames.Empty);
    setReason("");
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
        <Details direction="row" label="Employee Name:" value={handleNameSuffixEmployee(singleItem.name) || ""} />
        <Details
          direction="row"
          label="Offset Date: "
          value={DateTimeUtils.getIsoDateFullWord(singleItem.filing.dateFiled!)}
        />
        <Details direction="row" label="Schedule: " value={singleItem.filing.shiftSchedule.name} />
        <Details
          direction="row"
          label="Actual Time In & Out:"
          value={DateTimeUtils.fromTwoDateToTwoTimeRangeFormat(
            singleItem.filing.actual.dateFrom,
            singleItem.filing.actual.dateTo
          )}
        />
        <Details
          direction="row"
          label="Requested Time In & Out:"
          value={DateTimeUtils.fromTwoDateToTwoTimeRangeFormat(
            singleItem.filing.requested.dateFrom!,
            singleItem.filing.requested.dateTo!
          )}
        />
        <Details direction="row" label="Reference Number :" value={singleItem.filing.referenceNo} />

        <TextArea
          required
          label="Reason"
          rows={3}
          className="w-full"
          name="Reason"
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
          classNames={{ input: "poppins" }}
          size="xs"
          styles={{ label: { color: "#6d6d6d", fontSize: "14px" }, input: { fontSize: "14px" } }}
        />
      </Stack>
    </Confirmation>
  );
}
