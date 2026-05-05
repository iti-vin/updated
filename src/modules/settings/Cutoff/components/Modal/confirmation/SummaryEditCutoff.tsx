import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import { useGlobalStore } from "@shared/store";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useCutoffStore } from "../../../store/store";
import { useEditCutoffForm } from "@shared/hooks/useForm/Cutoff";

type EditRequestFormValues = ReturnType<typeof useEditCutoffForm>;

interface SummaryDetailsProps extends ModalProps {
  editForm: EditRequestFormValues;
}

export default function SummaryDetails({ opened, onClose, editForm }: SummaryDetailsProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, cutoffData } = useCutoffStore();
  const { setTwoDate } = useGlobalStore();

  const onHandleUpdate = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.UpdateSuccess);
    // queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    // setRequestData(filingRequestMLValues);
    editForm.reset();
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Edit);
    onClose();
  };

  //   const { mutate: updateMissedLog, isPending } = useEditMissedLog({
  //     id: viewItems.filing.id,
  //     formData: formData,
  //     onSuccess: onHandleUpdate,
  //   });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Update Cutoff Period?"
      //   isLoading={isPending}
      yes={{ onClick: onHandleUpdate, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Keep Editing" }}>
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
