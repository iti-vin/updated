import { ModalProps, Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useCutoffStore } from "../../../store/store";
import { useGlobalStore } from "@shared/store";
// import { useCreateRequestLeave } from "../../../hooks/useMutation";

interface SummaryNewCutoffProps extends ModalProps {
  //   newForm: NewFormValues;
}

export default function SummaryOpenCutoff({ opened, onClose }: SummaryNewCutoffProps) {
  const { viewItems, setOpenDialog, setOpenAlert, setOpenConfirmation } = useCutoffStore();
  const { setTwoDate } = useGlobalStore();

  //   const { mutate: createLeave, isPending } = useCreateRequestLeave({
  //     formData: formData,
  //     onSuccess: () => onHandleSubmit(),
  //   });

  const onHandleSubmit = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.OpenSucess);
    // newForm.reset();
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.View);
    onClose();
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Open Cutoff Period?"
      //   isLoading={isPending}
      yes={{ onClick: () => onHandleSubmit(), title: "Open" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Cutoff Period Code:" value={viewItems.code} />
        <Details direction="row" label="Cutoff Period Name:" value={viewItems.name} />
        <Details
          direction="row"
          label="Coverage Dates:"
          value={`${AbbreviatedMonthDateRange(viewItems.coverageDate.DateFrom, viewItems.coverageDate.DateTo)}`}
        />
        <Details direction="row" label="Payment Frequency:" value={viewItems.paymentFrequency} />
        <Details direction="row" label="Payroll Group:" value={viewItems.payrollGroup} />
        <Details direction="row" label="Pay Date:" value={DateTimeUtils.getIsoDateWord(viewItems.payDate || "")} />
      </Stack>
    </Confirmation>
  );
}
