/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Stack } from "@mantine/core";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { useOnBehalfCos } from "../../../api/mutation";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useChangeOfScheduleStore } from "../../../store";
import { ScheduleField, ScheduleType } from "../../../shared/ScheduleField";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ModalNames } from "@shared/assets/enums/Modal";
import { OnBehalfRequestProps } from "../../../models/form.types";
import { FileName } from "../../../constant";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

export default function SummaryOnBehalfConfirmation({ form }: OnBehalfRequestProps) {
  const store = useChangeOfScheduleStore();

  const { setSelectedRecords } = useEmployeeListStore();

  const onHandleSubmit = () => {
    store.setOpenConfirmation("");
    store.setOpenAlertOnBehalf(true);
    store.setOpenDialog("");
    queryClient.invalidateQueries({ queryKey: ["cos", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["cos"] });

    form.reset();
    AbbreviatedMonthDateRange;
    store.setFormData(new FormData());
    store.setCOSPeriod([null, null]);
    setSelectedRecords([]);
    store.setSelectedScheduleRecord([]);

    store.clearFiles(FileName.OnBehalf);

    store.setError("");
  };

  const onHandleBack = () => {
    store.setOpenConfirmation("");
    store.setOpenDialog(ModalNames.OnBehalf);
  };

  const { mutate: onBehalfCos, isPending } = useOnBehalfCos({
    onSuccess: onHandleSubmit,
    formData: store.formData,
  });

  const dateFrom = store.requestData.DateFiled.DateFrom || "";
  const dateTo = store.requestData.DateFiled.DateTo || "";
  const dateRange = AbbreviatedMonthDateRange(dateFrom, dateTo);

  return (
    <Confirmation
      opened={store.openConfirmation === ModalNames.OnBehalfConfirmation}
      onClose={onHandleBack}
      variant="warning"
      title={title.submitRequest}
      isLoading={isPending}
      yes={{ onClick: () => onBehalfCos(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.back }}>
      <Stack className="w-full h-full">
        <Details direction="row" label={placeholder.employeeName.label} value={store.requestData.EmployeeName} />
        <Details direction="row" label={placeholder.cosPeriod.label} value={dateRange} />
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
