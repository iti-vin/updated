/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Stack } from "@mantine/core";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { CosFormRequestValues } from "@shared/hooks/useForm/COS";
import { useChangeOfScheduleStore } from "../../../store";
import { useEditCos } from "../../../api/mutation";
import { ScheduleField, ScheduleType } from "../../../shared/ScheduleField";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalNames } from "@shared/assets/enums/Modal";
import { EditRequestProps } from "../../../models/form.types";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

export default function SummaryUpdateConfirmation({ form }: EditRequestProps) {
  const {
    setOpenConfirmation,
    setOpenAlert,
    setOpenDialog,
    setRequestData,
    formData,
    requestData,
    viewItems,
    ...props
  } = useChangeOfScheduleStore();

  const onHandleSubmit = () => {
    props.setIsEditSubmitted(true);
    setOpenConfirmation("");
    setOpenAlert(ModalNames.UpdateSuccess);
    setOpenDialog("");
    queryClient.invalidateQueries({ queryKey: ["cos"] });
    setRequestData(CosFormRequestValues);
    props.setCOSPeriod([null, null]);
    props.setSelectedScheduleRecord([]);

    const filing = props.singleItem?.filing;
    if (!filing) return;

    props.setError("");
    form.reset();
  };

  const onHandleBack = () => {
    setOpenConfirmation("");
    setOpenDialog(ModalNames.Edit);
  };

  const { mutate: editCos, isPending } = useEditCos({
    id: viewItems.filing.id,
    onSuccess: onHandleSubmit,
    formData: formData,
  });

  const dateFrom = requestData.DateFiled.DateFrom;
  const dateTo = requestData.DateFiled.DateTo;
  const dateRange = AbbreviatedMonthDateRange(dateFrom!, dateTo!);

  return (
    <Confirmation
      opened={props.openConfirmation === ModalNames.UpdateConfirmation}
      onClose={onHandleBack}
      variant="warning"
      title={title.updateRequest}
      isLoading={isPending}
      yes={{ onClick: () => editCos(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.keepEditing }}>
      <Stack className="w-full h-full">
        <Details direction="row" label={placeholder.cosPeriod.label} value={dateRange} />
        <Details direction="row" label={placeholder.requestSchedule.label} value={requestData.Requested.Name} />
        <ScheduleField type={ScheduleType.TextField} form={form} />
        <Details
          direction="row"
          label={placeholder.isRestDay.label}
          value={requestData.Requested.IsRestDay ? "Yes" : "No"}
        />
        <Details direction="row" label={placeholder.referenceNo.label} value={requestData.ReferenceNo} />
      </Stack>
    </Confirmation>
  );
}
