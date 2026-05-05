/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { Stack } from "@mantine/core";
import { usePayrollProcessingStore } from "../store/main";
import {
  NewRecordPayrollProcessFormValues,
  useNewRecordProcessPayrollForm,
} from "@shared/hooks/useForm/ProcessPayroll";
import { useNewPayrollMutation } from "../../api/mutation";

type NewRequestFormValues = ReturnType<typeof useNewRecordProcessPayrollForm>;

interface SummaryRequestProps {
  newForm: NewRequestFormValues;
}

export default function GenerateSummaryDetails({ newForm }: SummaryRequestProps) {
  const { openGenerate, setOpenGenerate, setOpenNew, setRequestedData, setOpenSuccess, requestedData } =
    usePayrollProcessingStore();

  const onHandleSubmit = () => {
    setOpenGenerate(false);
    setOpenSuccess(true);
    setOpenNew(true);
    queryClient.invalidateQueries({ queryKey: ["processTk", "request"] });
    newForm.reset();
    setRequestedData(NewRecordPayrollProcessFormValues);
  };

  const onHandleBack = () => {
    setOpenGenerate(false);
    setOpenNew(true);
  };

  const { mutate: createProcessPayroll, isPending } = useNewPayrollMutation({
    onSuccess: onHandleSubmit,
    data: requestedData,
  });

  return (
    <Confirmation
      opened={openGenerate}
      onClose={onHandleBack}
      variant="warning"
      title="Generate TimeKeeping?"
      isLoading={isPending}
      yes={{ onClick: () => createProcessPayroll(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="TK Process Name" value={requestedData.timekeeping.documentNo} />
        <Details direction="row" label="Coverage Dates" value={requestedData.timekeeping.cutOff?.name} />
        <Details direction="row" label="Payroll Process Name" value={requestedData.timekeeping.documentNo} />
        <Details
          direction="row"
          label="Payment Frequency"
          value={requestedData.timekeeping.cutOff?.paymentFrequency?.name}
        />
        <Details direction="row" label="Payroll Period" value={requestedData.timekeeping.cutOff?.period?.name} />
      </Stack>
    </Confirmation>
  );
}
