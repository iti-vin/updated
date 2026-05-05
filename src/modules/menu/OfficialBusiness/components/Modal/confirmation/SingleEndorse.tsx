/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { queryClient } from "@/services/client";
import { useOfficialBusinessStore } from "../../../store";
import { useSingleEndorseOfficialBusiness } from "../../../api/mutation";
import { formatName, handleFormatName } from "@shared/utils/sharedUtils";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { SingleDataOfficialBusiness } from "../../../assets/Values";
import { useState } from "react";
import { TextArea } from "@shared/components";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useProfileQuery } from "@shared/api/lookups";

export default function SingleEndorse({ opened, onClose }: ModalProps) {
  const { setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog, singleItem, viewDetailsActiveTab } =
    useOfficialBusinessStore();

  const onHandleSuccess = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleEndorse);
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "reviewal"] });
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "details"] });
    queryClient.refetchQueries({ queryKey: ["ob_reviewal_filed"] });
    setReason("");
  };

  const onHandleBack = () => {
    setReason("");
    setErrorReason("");
    setOpenConfirmation(ModalNames.Empty);
    setViewDetailsOpenDialog(ModalNames.View, {
      viewItems: singleItem,
      tab: viewDetailsActiveTab,
    });
  };

  const formData = new FormData();
  const [reason, setReason] = useState("");
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const name = handleFormatName(employeeName);
  const dateToHistory = MonthDateSameDay(singleItem.filing.dateRange.dateFrom, singleItem.filing.dateRange.dateTo);

  const generateEditLog = generateHistoryItem(reason, name, "Reviewed", dateToHistory);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...SingleDataOfficialBusiness(singleItem),
    EditLog: editLog,
  });

  const { mutate: singleEndorseOfficialBusiness, isPending } = useSingleEndorseOfficialBusiness({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: onHandleSuccess,
    onError: () => setReason(""),
  });

  const handleEndorse = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleEndorseOfficialBusiness();
    }
  };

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
      variant="warning"
      title="Endorse Request?"
      isLoading={isPending}
      yes={{ onClick: handleEndorse, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Back" }}
      children={
        <Stack className="w-full h-full p-4 gap-1">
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
            rows={3}
            className="w-full"
            name={placeholder.reason.label}
            placeholder={placeholder.reason.placeholder}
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
