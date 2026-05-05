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

import { useOffsetStore } from "../../../store";
import { useSingleEndorseOFF } from "../../../api/mutation";
import { TextArea } from "@shared/components";
import { useState } from "react";
import { SingleDataOffset } from "../../../assets/Values";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened" | "panel">>;

export default function OffsetSingleEndorseSummary({ opened, panel }: RequiredModalProps) {
  const { viewDetailsActiveTab, singleItem, setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog } =
    useOffsetStore();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, {
      viewItems: singleItem,
      tab: viewDetailsActiveTab,
    });
    setReason("");
  };
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const dateFiled = DateTimeUtils.getIsoDateWord(String(singleItem.filing.dateFiled));
  const formData = new FormData();
  const generateEditLog = generateHistoryItem(reason, formatName, "Reviewed", dateFiled);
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
    queryClient.refetchQueries({ queryKey: ["offset_reviewal_filed"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleEndorse);
    setReason("");
  };

  const { mutate: singleEndorseOffset, isPending } = useSingleEndorseOFF({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleEndorseOffset();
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
        <Details direction="row" label="Employee Name:" value={singleItem.name} />
        <Details
          direction="row"
          label="Date Filed: "
          value={DateTimeUtils.getIsoDateFullWord(singleItem.filing.dateFiled!)}
        />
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
        <Details direction="row" label="Reason:" value={singleItem.filing.reason} />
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
