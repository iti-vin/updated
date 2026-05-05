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
import { useCreateCos } from "../../../api/mutation";
import { ScheduleField, ScheduleType } from "../../../shared/ScheduleField";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalNames } from "@shared/assets/enums/Modal";
import { NewRequestProps } from "../../../models/form.types";
import { COS_QUERY_KEYS, FileName } from "../../../constant";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

export default function SummaryRequestConfirmation({ form }: NewRequestProps) {
  const store = useChangeOfScheduleStore();

  const onHandleSubmit = () => {
    store.setOpenConfirmation("");
    store.setOpenAlert(ModalNames.SubmitSuccess);
    store.setOpenDialog("");
    store.setRequestData(CosFormRequestValues);
    queryClient.invalidateQueries({ queryKey: ["cos"] });
    queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.BADGE_REVIEWAL] });
    queryClient.refetchQueries({ queryKey: [COS_QUERY_KEYS.BADGE_APPROVAL] });

    form.reset();

    store.setCOSPeriod([null, null]);
    store.setIsRestDayChecked(false);
    store.isRestDayFieldFn?.(false);
    store.setSelectedScheduleRecord([]);
    store.clearFiles(FileName.New);

    store.setError("");
  };

  const onHandleBack = () => {
    store.setOpenConfirmation("");
    store.setOpenDialog(ModalNames.New);
  };

  const { mutate: createCos, isPending } = useCreateCos({
    onSuccess: onHandleSubmit,
    formData: store.formData,
  });

  const dateFrom = store.requestData.DateFiled.DateFrom || "";
  const dateTo = store.requestData.DateFiled.DateTo || "";

  return (
    <Confirmation
      opened={store.openConfirmation === ModalNames.RequestConfirmation}
      onClose={onHandleBack}
      variant="warning"
      title={title.submitRequest}
      isLoading={isPending}
      yes={{ onClick: () => createCos(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.back }}>
      <Stack className="w-full h-full">
        <Details
          direction="row"
          label={placeholder.cosPeriod.label}
          value={AbbreviatedMonthDateRange(dateFrom, dateTo)}
        />
        <Details direction="row" label={placeholder.requestSchedule.label} value={store.requestData.Requested.Name} />
        <ScheduleField type={ScheduleType.TextField} form={form} />
        <Details
          direction="row"
          label={placeholder.isRestDay.label}
          value={store.requestData.Requested.IsRestDay ? "Yes" : "No"}
        />
        <Details direction="row" label={placeholder.referenceNo.label} value={store.requestData.ReferenceNo} />
      </Stack>
    </Confirmation>
  );
}
