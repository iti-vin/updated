/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { Stack } from "@mantine/core";

import { queryClient } from "@/services/client";

import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { ApplicationModalProps } from "@shared/assets/types/Modal";

import { useCTOStore } from "../../../store";
import { useSingleEndorseCTO } from "../../../api/mutation";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { ctoRequestValues } from "../../../models/request";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useState } from "react";
import { TextArea } from "@shared/components";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { CTOItemsValues } from "../../../models/response";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened">>;

export default function SingleEndorse({ opened }: RequiredModalProps) {
  const {
    viewDetailsActiveTab,
    singleItem,
    setOpenConfirmation,
    setOpenAlert,
    setViewDetailsOpenDialog,
    setSelectedRecords,
    setError,
    reason,
    setReason,
    setSingleItem,
  } = useCTOStore();

  const [errorReason, setErrorReason] = useState<string | null>(null);

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, {
      viewItems: singleItem,
      tab: viewDetailsActiveTab,
    });
    setReason("");
    setErrorReason("");
    setError("");
  };

  const triggerSuccess = () => {
    setErrorReason(null);
    queryClient.refetchQueries({ queryKey: ["cto_reviewal_filed"] });
    queryClient.invalidateQueries({ queryKey: ["cto", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["cto", "details"] });
    queryClient.invalidateQueries({ queryKey: ["cto", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["cto", "request"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleEndorse);
    setSelectedRecords([]);
    setReason("");
    setError("");
    setErrorReason("");
  };

  let formData = new FormData();
  const dateFiled = MonthDateSameDay(singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo);
  const generateEditLog = generateHistoryItem(reason, formatName, "Reviewed", dateFiled);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...ctoRequestValues(singleItem),
    EditLog: editLog,
  });

  const { mutate: singleEndorseLeave, isPending } = useSingleEndorseCTO({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const onHandleClose = () => {
    setOpenConfirmation(ModalNames.Empty);
    setReason("");
    setErrorReason("");
    setSingleItem(CTOItemsValues);
  };

  const handleSingleEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleEndorseLeave();
    }
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleClose}
      variant="warning"
      title="Endorse Request?"
      isLoading={isPending}
      yes={{ onClick: handleSingleEndorse, title: "Confirm" }}
      no={{ onClick: onHandleBack!, title: "Back" }}
      children={
        <Stack className="w-full h-full p-4 gap-2">
          <Details direction="row" label="Employee Name: " value={handleNameSuffixEmployee(singleItem.name)} />
          <Details
            direction="row"
            label="Leave Period:"
            value={DateTimeUtils.toDateRange(singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo)}
          />
          <Details direction="row" label="Leave Option:" value={singleItem.filing.leaveOption.name} />
          <Details direction="row" label="Reason:" value={singleItem.filing.reason} />
          <TextArea
            label="Reason"
            rows={3}
            className="w-full"
            withAsterisk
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
      }
    />
  );
}
