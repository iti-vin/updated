import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import { useGlobalStore } from "@shared/store";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { usePayrollParameterStore } from "../../../store/store";
import { useEditPayrollParameterForm } from "@shared/hooks/useForm/PayrollParameter";

type EditHolidayFormValues = ReturnType<typeof useEditPayrollParameterForm>;

interface SummaryDetailsProps extends ModalProps {
  editForm: EditHolidayFormValues;
}

export default function SummaryDetails({ opened, onClose, editForm }: SummaryDetailsProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, payrollParameterData } = usePayrollParameterStore();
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
      title="Update Record?"
      //   isLoading={isPending}
      yes={{ onClick: onHandleUpdate, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Payroll Parameter Code:" value={payrollParameterData.code} />
        <Details direction="row" label="Payroll Parameter Name:" value={payrollParameterData.name} />
      </Stack>
    </Confirmation>
  );
}
