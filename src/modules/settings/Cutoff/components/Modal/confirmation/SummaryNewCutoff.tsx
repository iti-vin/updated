import { ModalProps, Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useCutoffStore } from "../../../store/store";
import { useNewCutoffForm } from "@shared/hooks/useForm/Cutoff";
import { useGlobalStore } from "@shared/store";
// import { useCreateRequestLeave } from "../../../hooks/useMutation";

type NewFormValues = ReturnType<typeof useNewCutoffForm>;

interface SummaryNewCutoffProps extends ModalProps {
  newForm: NewFormValues;
}

export default function SummaryNewCutoff({ opened, onClose, newForm }: SummaryNewCutoffProps) {
  const { cutoffData, setOpenDialog, setOpenAlert, setOpenConfirmation } = useCutoffStore();
  const { setTwoDate } = useGlobalStore();

  //   const { mutate: createLeave, isPending } = useCreateRequestLeave({
  //     formData: formData,
  //     onSuccess: () => onHandleSubmit(),
  //   });

  const onHandleSubmit = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    newForm.reset();
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
    onClose();
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Save Cutoff Period?"
      //   isLoading={isPending}
      yes={{ onClick: () => onHandleSubmit(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Cutoff Period Code:" value={cutoffData.code} />
        <Details direction="row" label="Cutoff Period Name:" value={cutoffData.name} />
        <Details
          direction="row"
          label="Coverage Dates:"
          value={`${AbbreviatedMonthDateRange(cutoffData.coverageDate.DateFrom, cutoffData.coverageDate.DateTo)}`}
        />
        <Details direction="row" label="Payment Frequency:" value={cutoffData.paymentFrequency} />
        <Details direction="row" label="Payroll Group:" value={cutoffData.payrollGroup} />
        <Details direction="row" label="Pay Date:" value={DateTimeUtils.getIsoDateWord(cutoffData.date || "")} />
      </Stack>
    </Confirmation>
  );
}
