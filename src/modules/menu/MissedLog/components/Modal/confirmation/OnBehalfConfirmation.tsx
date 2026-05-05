/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Stack } from "@mantine/core";
import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { queryClient } from "@/services/client";
import { filingRequestMLValues } from "@shared/hooks/useForm/ML";
import { useGlobalStore } from "@shared/store";
import Details from "@shared/ui/display/Details";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useOnBehalfMissedLog } from "../../../api/mutation";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { placeholder } from "shared/assets/data/placeholder.json";
import { FileName } from "../../../constant";
import { OnBehalfRequestProps } from "@/modules/menu/MissedLog/models";

export default function OnBehalfConfirmation({ form }: OnBehalfRequestProps) {
  const store = useMissedLogStore();

  const { setTwoDate } = useGlobalStore();
  const { employee, setSelectedRecords } = useEmployeeListStore();

  const onHandleSubmit = () => {
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenAlert(ModalNames.OnBehalf);
    store.setOpenDialog(ModalNames.Empty);

    queryClient.invalidateQueries({ queryKey: ["missedLog", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    queryClient.invalidateQueries({ queryKey: ["missedLog", "approval"] });
    form.reset();
    store.setRequestData(filingRequestMLValues);
    store.setFormData(new FormData());
    setTwoDate([null, null]);

    setSelectedRecords([EmployeeValues]);
    store.clearFiles(FileName.OnBehalf);
  };

  const onHandleBack = () => {
    store.setOpenConfirmation(ModalNames.Empty);
    store.setOpenDialog(ModalNames.OnBehalf);
  };

  const { mutate: onBehalfMissedLog, isPending } = useOnBehalfMissedLog({
    onSuccess: onHandleSubmit,
    formData: store.formData,
  });

  const handleOpen = store.openConfirmation === ModalNames.OnBehalf;

  return (
    <Confirmation
      opened={handleOpen}
      onClose={onHandleBack}
      variant="warning"
      title="Submit Request?"
      isLoading={isPending}
      yes={{ onClick: () => onBehalfMissedLog(), title: "Confirm" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full gap-3">
        <Details direction="row" label={placeholder.employeeName.label} value={employee.name} />

        <Details
          direction="row"
          label={placeholder.missedLogDate.label}
          value={DateTimeUtils.getIsoDateWord(store.requestData.DateFiled!)}
        />
        <Details direction="row" label={placeholder.logType.label} value={store.requestData.LogType.Name!} />
        <Details
          direction="row"
          label={placeholder.logTime.label}
          value={DateTimeUtils.timeSecondsToUnits(store.requestData.TimeInOut)}
        />
        <Details direction="row" label={placeholder.referenceNo.label} value={store.requestData.ReferenceNo} />
      </Stack>
    </Confirmation>
  );
}
