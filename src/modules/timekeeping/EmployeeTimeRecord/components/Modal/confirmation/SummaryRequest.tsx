/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { ModalProps, Stack } from "@mantine/core";
import { queryClient } from "@/services/client";
import { useGlobalStore } from "@shared/store";
import Details from "@shared/ui/display/Details";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEmployeeTimeRecordMutation } from "../../../api/mutation";
import { FormRequestValuesETR, useNewEmployeeTimeRecordForm } from "@shared/hooks/useForm/ETR";
import { useEmployeeTimeRecordStore } from "../../../store";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { toTitleCase } from "@shared/utils/sharedUtils";

type NewRequestFormValues = ReturnType<typeof useNewEmployeeTimeRecordForm>;

interface SummaryRequestProps extends ModalProps {
  newForm: NewRequestFormValues;
}

export default function SummaryRequest({ opened, onClose, newForm }: SummaryRequestProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, setRequestData, formData, requestData } =
    useEmployeeTimeRecordStore();
  const { setTwoDate } = useGlobalStore();
  const onHandleSubmit = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    setOpenDialog(ModalNames.Empty);

    queryClient.invalidateQueries({ queryKey: ["employeeTimeRecord", "request"] });
    newForm.reset();
    setRequestData(FormRequestValuesETR);
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
  };

  const { mutate: createEmployeeTimeRecord, isPending } = useEmployeeTimeRecordMutation({
    onSuccess: onHandleSubmit,
    formData: formData,
  });
  const { employee } = useEmployeeListStore();
  return (
    <Confirmation
      opened={opened}
      onClose={onClose}
      variant="warning"
      title="Submit Request?"
      isLoading={isPending}
      yes={{ onClick: () => createEmployeeTimeRecord(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Employee Name:" value={toTitleCase(employee.name)} />
        <Details direction="row" label="Date:" value={DateTimeUtils.dateDashToWord(requestData.DateFiled!)} />
        <Details direction="row" label="Log Time:" value={DateTimeUtils.timeSecondsToUnits(requestData.LogTime)} />
      </Stack>
    </Confirmation>
  );
}
