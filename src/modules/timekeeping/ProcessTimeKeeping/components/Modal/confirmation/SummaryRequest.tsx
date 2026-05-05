/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useCreateNewRecordProcessTk } from "../../../api/mutation";
import { NewRecordProcessTkValues, useNewRecordProcessTkForm } from "@shared/hooks/useForm/ProcessTk";
import { useProcessTkStore } from "../../../store";
import { Stack } from "@mantine/core";

type NewRequestFormValues = ReturnType<typeof useNewRecordProcessTkForm>;

interface SummaryRequestProps {
  newForm: NewRequestFormValues;
  opened: boolean;
}

export default function SummaryRequest({ opened, newForm }: SummaryRequestProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, setRequestData, formData, requestData } =
    useProcessTkStore();

  const onHandleSubmit = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    setOpenDialog(ModalNames.Empty);
    queryClient.invalidateQueries({ queryKey: ["processTk", "request"] });
    newForm.reset();
    setRequestData(NewRecordProcessTkValues);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.NewRecord);
  };

  const { mutate: createProcessTk, isPending } = useCreateNewRecordProcessTk({
    onSuccess: onHandleSubmit,
    formData: formData,
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Generate TimeKeeping?"
      isLoading={isPending}
      yes={{ onClick: () => createProcessTk(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Cutoff Period Name" value={requestData.cutOff.period.name} />
        <Details direction="row" label="Coverage Date" value={requestData.cutOff.name} />
        <Details direction="row" label="Payroll Group" value={requestData.payrollGroup.name} />
        <Details direction="row" label="Payment Frequency" value={requestData.cutOff.paymentFrequency.name} />
      </Stack>
    </Confirmation>
  );
}
