import { ModalProps, Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { ModalNames } from "@shared/assets/enums/Modal";
import { usePayrollParameterStore } from "../../../store/store";
import { useGlobalStore } from "@shared/store";
import { useNewPayrollParameterForm } from "@shared/hooks/useForm/PayrollParameter";
// import { useCreateRequestLeave } from "../../../hooks/useMutation";

type NewFormValues = ReturnType<typeof useNewPayrollParameterForm>;

interface SummaryNewPayrollParameterProps extends ModalProps {
  newForm: NewFormValues;
}

export default function SummaryNewParameter({ opened, onClose, newForm }: SummaryNewPayrollParameterProps) {
  const { payrollParameterData, setOpenDialog, setOpenAlert, setOpenConfirmation } = usePayrollParameterStore();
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
      title="Save Record?"
      //   isLoading={isPending}
      yes={{ onClick: () => onHandleSubmit(), title: "Submit" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Payroll Parameter Code:" value={payrollParameterData.code} />
        <Details direction="row" label="Payroll Parameter Name:" value={payrollParameterData.name} />
      </Stack>
    </Confirmation>
  );
}
