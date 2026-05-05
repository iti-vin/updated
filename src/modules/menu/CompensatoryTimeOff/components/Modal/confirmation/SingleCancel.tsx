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
import { queryKeyMap } from "@/modules/menu/Leave/utils/queryKeyMap";

import { useCTOStore } from "../../../store";
import { useSingleCancelCTO } from "../../../api/mutation";
import { ctoRequestValues } from "../../../models/request";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { TextArea } from "@shared/components";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useState } from "react";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { CTOItemsValues } from "../../../models/response";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened" | "panel">>;

export default function SingleCancel({ opened, panel }: RequiredModalProps) {
  const {
    viewDetailsActiveTab,
    singleItem,
    setOpenConfirmation,
    setOpenAlert,
    setViewDetailsOpenDialog,
    setSelectedRecords,
    setError,
    setReason,
    reason,
    setSingleItem,
  } = useCTOStore();
  // const [reason, setReason] = useState("");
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
  };

  const triggerSuccess = () => {
    const queryKey = queryKeyMap("cto")[panel];
    if (queryKey) {
      queryClient.refetchQueries({ queryKey: ["cto_approval_filed"] });
      queryClient.refetchQueries({ queryKey: ["cto_reviewal_filed"] });
      queryClient.invalidateQueries({ queryKey: queryKey });
      queryClient.invalidateQueries({ queryKey: ["cto", "details"] });
      queryClient.invalidateQueries({ queryKey: ["all_cto_credits"] });
      queryClient.invalidateQueries({ queryKey: ["cto_credits"] });
      queryClient.invalidateQueries({ queryKey: ["cto", "filings"] });
      queryClient.invalidateQueries({ queryKey: ["cto", "request"] });
      queryClient.invalidateQueries({ queryKey: ["cto", "reviewal"] });
    }
    setReason("");
    setError("");
    setErrorReason("");
    setSelectedRecords([]);
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleCancel);
  };

  let formData = new FormData();

  const dateFiled = MonthDateSameDay(singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo);
  const generateEditLog = generateHistoryItem(reason, formatName, "Cancelled", dateFiled);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...ctoRequestValues(singleItem),
    EditLog: editLog,
  });

  const { mutate: singleCancelCTO, isPending } = useSingleCancelCTO({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: triggerSuccess,
  });

  const handleSingleCancel = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleCancelCTO();
    }
  };

  const onHandleClose = () => {
    setOpenConfirmation(ModalNames.Empty);
    setReason("");
    setErrorReason("");
    setError("");
    setSingleItem(CTOItemsValues);
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleClose}
      variant="danger"
      title="Cancel Request?"
      isLoading={isPending}
      yes={{ onClick: handleSingleCancel, title: "Confirm" }}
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
            required
            withAsterisk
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
      }
    />
  );
}
