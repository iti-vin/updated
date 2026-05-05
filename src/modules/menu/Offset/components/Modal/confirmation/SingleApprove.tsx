/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useState } from "react";
import { Stack } from "@mantine/core";

import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { queryKeyMap } from "@shared/utils/useQueryKeyMap";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { placeholder } from "shared/assets/data/placeholder.json";
import { queryClient } from "@/services/client";
import { useOffsetStore } from "../../../store";
import { useSingleApproveOFF } from "../../../api/mutation";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { SingleDataOffset } from "../../../assets/Values";
import { TextArea } from "@shared/components";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened" | "panel">>;

export default function OffsetSingleApproveSummary({ opened, panel }: RequiredModalProps) {
  const {
    viewDetailsActiveTab,
    singleItem,
    setOpenConfirmation,
    setOpenAlert,
    setOpenDialog,
    setViewDetailsOpenDialog,
  } = useOffsetStore();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.View);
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
  const dateFiled = DateTimeUtils.getIsoDateWord(String(singleItem.filing.dateFiled));
  const formData = new FormData();
  const generateEditLog = generateHistoryItem(reason, formatName, "Approved", dateFiled);
  const editLog = appendHistoryItem(singleItem.editLog!, generateEditLog);
  appendFormData(formData, {
    ...SingleDataOffset(singleItem),
    CancelledRequest: {
      Id: singleItem.filing.cancelledBy?.id! ?? 0,
      Name: singleItem.filing.cancelledBy?.name! ?? "null",
      Date: singleItem.filing.cancelledBy?.date! ?? new Date().toISOString(),
    },
    ApprovedRequest: {
      Id: singleItem.filing.approvedBy?.id! ?? 0,
      Name: singleItem.filing.approvedBy?.name! ?? "null",
      Date: singleItem.filing.approvedBy?.date! ?? new Date().toISOString(),
    },
    ReviewedRequest: {
      Id: singleItem.filing.reviewedBy?.id! ?? 0,
      Name: singleItem.filing.reviewedBy?.name! ?? "null",
      Date: singleItem.filing.reviewedBy?.date! ?? new Date().toISOString(),
    },
    EditLog: editLog,
  });

  const triggerSuccess = () => {
    const queryKey = queryKeyMap("offset")[panel];
    if (queryKey) queryClient.invalidateQueries({ queryKey });
    queryClient.invalidateQueries({ queryKey: ["offset", "details"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "request"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "approval"] });
    queryClient.invalidateQueries({ queryKey: ["offset", "filings"] });
    queryClient.refetchQueries({ queryKey: ["offset_approval_filed"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleApprove);
    setReason("");
  };

  const { mutate: singleApproveOffset, isPending } = useSingleApproveOFF({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleApprove = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleApproveOffset();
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
      title="Approve Request?"
      isLoading={isPending}
      yes={{ onClick: onHandleApprove, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Back" }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label="Employee Name:" value={singleItem.name} />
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
        <Details direction="row" label={placeholder.referenceNo.label} value={singleItem.filing.referenceNo} />

        <TextArea
          required
          label={placeholder.reason.label}
          placeholder="Enter a reason"
          rows={3}
          className="w-full"
          name={placeholder.reason.name}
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
