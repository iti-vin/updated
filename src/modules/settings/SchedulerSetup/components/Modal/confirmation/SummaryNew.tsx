import { ModalProps, Stack, Text } from "@mantine/core";
import Confirmation from "@shared/ui/modals/confirmation";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useSchedulerSetupStore } from "../../../store/store";
import { useNewApprovelSetupForm } from "@shared/hooks/useForm/ApprovalSetup";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";

// import { useCreateRequestLeave } from "../../../hooks/useMutation";

type NewFormValues = ReturnType<typeof useNewApprovelSetupForm>;

interface SummaryNewProps extends ModalProps {
  newForm: NewFormValues;
}

export default function SummaryNew({ opened, onClose, newForm }: SummaryNewProps) {
  const { setOpenDialog, setOpenAlert, setOpenConfirmation } = useSchedulerSetupStore();
  const { employees, setEmployees, selectedSchedulers } = useEmployeeListStore();

  //   const { mutate: createLeave, isPending } = useCreateRequestLeave({
  //     formData: formData,
  //     onSuccess: () => onHandleSubmit(),
  //   });

  const reassigned = selectedSchedulers.filter((scheduler) =>
    employees.some((emp) => emp.previousScheduler && scheduler.id !== emp.previousScheduler?.id)
  );

  const newAssigned = selectedSchedulers.filter((scheduler) =>
    employees.some((emp) => !emp.previousScheduler && scheduler.id === emp.scheduler?.id)
  );

  const reassignedCount = reassigned.length;
  const newAssignedCount = newAssigned.length;

  const onHandleSubmit = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    newForm.reset();
    setEmployees([]);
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
      yes={{ onClick: () => onHandleSubmit(), title: "Save" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full px-4 pb-4 flex items-center">
        <Text>The following updates will be applied:</Text>
        <Stack className="w-full h-full  pl-[20px] flex items-start">
          {reassignedCount > 0 && (
            <li>
              <span className="font-bold">{reassignedCount} employees </span> will be reassigned
            </li>
          )}

          {newAssignedCount > 0 && (
            <li>
              <span className="font-bold">{newAssignedCount} new </span>records will be created
            </li>
          )}
        </Stack>
      </Stack>
    </Confirmation>
  );
}
