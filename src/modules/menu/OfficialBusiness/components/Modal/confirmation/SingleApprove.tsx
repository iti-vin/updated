2; /**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { queryClient } from "@/services/client";
import { useOfficialBusinessStore } from "../../../store";
import { useSingleApproveOfficialBusiness } from "../../../api/mutation";
import { formatName, handleFormatName } from "@shared/utils/sharedUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { SingleDataOfficialBusiness } from "../../../assets/Values";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { TextArea } from "@shared/components";
import { useState } from "react";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useProfileQuery } from "@shared/api/lookups";

export default function SingleApprove({ opened, onClose }: ModalProps) {
  const { setOpenConfirmation, setOpenAlert, setViewDetailsOpenDialog, viewDetailsActiveTab, singleItem } =
    useOfficialBusinessStore();

  const onHandleSuccess = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SingleApprove);
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "request"] });
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "approval"] });
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "details"] });
    queryClient.refetchQueries({ queryKey: ["ob_approval_filed"] });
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
  const generateEditLog = generateHistoryItem(reason, name, "Approved", dateToHistory);
  const editLog = appendHistoryItem(singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...SingleDataOfficialBusiness(singleItem),
    DepartmentId: singleItem.departmentId ?? 0,
    EditLog: editLog,
  });

  const { mutate: singleApproveOfficialBusiness, isPending } = useSingleApproveOfficialBusiness({
    id: singleItem.filing.id,
    formData: formData,
    onSuccess: onHandleSuccess,
    onError: () => setReason(""),
  });

  const handleApprove = () => {
    if (!reason.trim()) {
      setErrorReason("Reason is required");
    } else {
      setErrorReason(null);
      singleApproveOfficialBusiness();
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
      title="Approve Request?"
      isLoading={isPending}
      yes={{ onClick: handleApprove, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Back" }}
      children={
        <Stack className="w-full h-full p-4 gap-1">
          <Details direction="row" label={placeholder.employeeName.label} value={formatName(singleItem.name)} />
          <Details direction="row" label={placeholder.employeeCode.label} value={singleItem.code} />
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
            styles={{ label: { color: "#6d6d6d", fontSize: "14px" } }}
          />
        </Stack>
      }
    />
  );
}
