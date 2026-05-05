/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useOfficialBusinessStore } from "../../../store";
import { SingleDataOfficialBusiness } from "../../../assets/Values";
import { useSingleCancelOfficialBusiness } from "../../../api/mutation";
import { useEffect, useState } from "react";
import { TextArea } from "@shared/components";
import { formatName, handleFormatName } from "@shared/utils/sharedUtils";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useProfileQuery } from "@shared/api/lookups";

export default function CancelConfirmation({ opened, onClose }: ModalProps) {
  const [reason, setReason] = useState<string>("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { singleItem, setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog, viewDetailsActiveTab } =
    useOfficialBusinessStore();

  const onHandleSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["officialBusiness"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_off_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_ot_date"] });
    queryClient.invalidateQueries({ queryKey: ["suggested_employee_off_date"] });
    queryClient.refetchQueries({ queryKey: ["ob_approval_filed"] });
    queryClient.refetchQueries({ queryKey: ["ob_reviewal_filed"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleCancel);
    setReason("");
  };

  const onHandleBack = () => {
    setErrorReason("");
    setReason("");
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, {
      viewItems: singleItem,
      tab: viewDetailsActiveTab,
    });
  };

  const formData = new FormData();
  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const name = handleFormatName(employeeName);
  const dateToHistory = MonthDateSameDay(singleItem.filing.dateRange.dateFrom, singleItem.filing.dateRange.dateTo);
  const generateEditLog = generateHistoryItem(reason, name, "Cancelled", dateToHistory);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, { ...SingleDataOfficialBusiness(singleItem), EditLog: editLog });

  const { mutate: singleCancelOfficialBusiness, isPending } = useSingleCancelOfficialBusiness({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: onHandleSuccess,
    onError: () => setReason(""),
  });

  const handleCancel = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleCancelOfficialBusiness();
    }
  };

  useEffect(() => {
    setErrorReason(null);
  }, [opened]);

  const onHandleClose = () => {
    onClose();
    setOpenConfirmation(ModalNames.Empty);
    setReason("");
    setErrorReason("");
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleClose}
      variant="danger"
      isLoading={isPending}
      title="Cancel Request?"
      yes={{ onClick: handleCancel, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Back" }}
      children={
        <Stack className="w-full h-full gap-1">
          <Details direction="row" label={placeholder.employeeName.label} value={formatName(singleItem.name)} />
          <Details
            direction="row"
            label={placeholder.obPeriod.label}
            value={DateTimeUtils.toDateRangeHalftMonthWord(
              singleItem.filing.dateRange.dateFrom!,
              singleItem.filing.dateRange.dateTo!
            )}
          />
          <Details
            direction="row"
            label={placeholder.obTimeInOut.label}
            value={DateTimeUtils.twoTimeRangeFormat(
              singleItem.filing.timeRange.timeIn!,
              singleItem.filing.timeRange.timeOut!
            )}
          />
          <Details direction="row" label={placeholder.location.label} value={singleItem.filing.location.name} />
          <Details
            direction="row"
            label={placeholder.branch.label}
            value={singleItem.filing.location.locationBranch ? singleItem.filing.location.locationBranch : "None"}
          />
          <Details direction="row" label={placeholder.referenceNo.label} value={singleItem.filing.referenceNo} />
          <TextArea
            withAsterisk
            label={placeholder.reason.label}
            placeholder={placeholder.reason.placeholder}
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
          />
        </Stack>
      }
    />
  );
}
