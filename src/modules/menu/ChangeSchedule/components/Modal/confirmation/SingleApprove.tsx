/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { ApplicationModalProps } from "@shared/assets/types/Modal";
import { queryClient } from "@/services/client";
import { useState } from "react";
import { TextArea } from "@shared/components";
import { formatName as properCase, handleFormatName } from "@shared/utils/sharedUtils";
import { useChangeOfScheduleStore } from "../../../store";
import { useSingleApproveCos } from "../../../api/mutation";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { COS_QUERY_KEYS } from "../../../constant";
import { ScheduleField, ScheduleType } from "../../../shared/ScheduleField";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { SingleData } from "../../../models/request";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalNames } from "@shared/assets/enums/Modal";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";
import { fieldErrorMessage } from "@shared/assets/data/error-messages.json";
import { useProfileQuery } from "@shared/api/lookups";

type RequiredModalProps = Required<Pick<ApplicationModalProps, "opened">>;

export default function SingleApprove({ opened }: RequiredModalProps) {
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const { ...props } = useChangeOfScheduleStore();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const onHandleBack = () => {
    props.setOpenApprove(false);
    props.setOpenDialog(ModalNames.View);
    setErrorReason(null);
    props.setReason("");
  };

  const triggerSuccess = () => {
    if (!props.reason.trim()) {
      setErrorReason(fieldErrorMessage.reason.required);
    } else {
      setErrorReason(null);
      queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.APPROVAL] });
      queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.BADGE_APPROVAL] });
      queryClient.invalidateQueries({ queryKey: ["cos", "approval"] });
      queryClient.invalidateQueries({ queryKey: ["cos", "details"] });
      queryClient.invalidateQueries({ queryKey: ["cos"] });
      props.setOpenApprove(false);
      props.setOpenAlert(ModalNames.SingleApprove);
      props.setReason("");
    }

    props.setError("");
  };

  const formData = new FormData();

  const datePeriodFiled = AbbreviatedMonthDateRange(
    props.singleItem.filing.dateFiled.dateFrom,
    props.singleItem.filing.dateFiled.dateTo
  );

  const generateEditLog = generateHistoryItem(props.reason, formatName, "Approved", datePeriodFiled);
  const editLog = appendHistoryItem(props.singleItem.editLog, generateEditLog);
  appendFormData(formData, {
    ...SingleData(props.singleItem),
    EditLog: editLog,
  });

  const { mutate: singleApproveCos, isPending } = useSingleApproveCos({
    id: props.singleItem.filing.id,
    onSuccess: triggerSuccess,
    formData: formData,
  });

  const filing = props.singleItem.filing;
  const dateFiled = filing.dateFiled;
  const dateFrom = dateFiled.dateFrom || "";
  const dateTo = dateFiled.dateTo || "";

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title={title.approveRequest}
      isLoading={isPending}
      yes={{ onClick: singleApproveCos, title: actionBtn.confirm }}
      no={{ onClick: onHandleBack, title: actionBtn.back }}>
      <Stack className="w-full h-full gap-2">
        <Details direction="row" label={placeholder.employeeName.label} value={properCase(props.singleItem.name)} />
        <Details
          direction="row"
          label={placeholder.cosPeriod.label}
          value={AbbreviatedMonthDateRange(dateFrom, dateTo)}
        />
        <Details direction="row" label={placeholder.requestSchedule.label} value={filing.requested.name} />
        <ScheduleField type={ScheduleType.TextField} form={props.viewItems.filing.requested.id} />
        <Details
          direction="row"
          label={placeholder.isRestDay.label}
          value={filing.requested.isRestDay ? "Yes" : "No"}
        />
        <Details direction="row" label={placeholder.referenceNo.label} value={filing.referenceNo} />

        <TextArea
          withAsterisk
          label={placeholder.reason.label}
          placeholder={placeholder.reason.placeholder}
          value={props.reason}
          error={errorReason}
          onChange={(event) => {
            const value = event.target.value;
            props.setReason(value);
            if (value.trim()) {
              setErrorReason(null);
            }
          }}
        />
      </Stack>
    </Confirmation>
  );
}
