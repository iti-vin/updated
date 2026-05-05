import { ModalProps, Stack, Text } from "@mantine/core";
import Confirmation from "@shared/ui/modals/confirmation";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useApprovalSetupStore } from "../../../store/store";
import { useNewApprovelSetupForm } from "@shared/hooks/useForm/ApprovalSetup";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { Employee } from "@shared/api/lookups/employee";
// import { useCreateRequestLeave } from "../../../hooks/useMutation";

type NewFormValues = ReturnType<typeof useNewApprovelSetupForm>;

interface SummaryNewProps extends ModalProps {
  newForm: NewFormValues;
}

export default function SummaryNew({ opened, onClose, newForm }: SummaryNewProps) {
  const { setOpenDialog, setOpenAlert, setOpenConfirmation } = useApprovalSetupStore();
  const { employees, setEmployees, selectedApprovers, selectedReviewers } = useEmployeeListStore();

  //   const { mutate: createLeave, isPending } = useCreateRequestLeave({
  //     formData: formData,
  //     onSuccess: () => onHandleSubmit(),
  //   });

  const getReassigned = (values: Employee[], key: "previousReviewer" | "previousApprover") => {
    return values.filter((val) => employees.some((emp) => emp[key] && val?.id !== emp[key]?.id));
  };

  const getNewAssigned = (
    values: Employee[],
    key: "previousReviewer" | "previousApprover",
    role: "reviewer" | "approver"
  ) => {
    return values.filter((val) => employees.some((emp) => !emp[key] && val.id === emp[role]?.id));
  };

  const reassignedReviewers = getReassigned(selectedReviewers, "previousReviewer");
  const reassignedApprovers = getReassigned(selectedApprovers, "previousApprover");

  const newAssignedReviewers = getNewAssigned(selectedReviewers, "previousReviewer", "reviewer");
  const newAssignedApprovers = getNewAssigned(selectedApprovers, "previousApprover", "approver");

  const finalReassigned = reassignedReviewers.length + reassignedApprovers.length;
  const finalNewAssigned = newAssignedReviewers.length + newAssignedApprovers.length;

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
          {finalReassigned > 0 && (
            <li>
              <span className="font-bold">{finalReassigned} employees </span> will be reassigned
            </li>
          )}

          {finalNewAssigned > 0 && (
            <li>
              <span className="font-bold">{finalNewAssigned} new </span>records will be created
            </li>
          )}
        </Stack>
      </Stack>
    </Confirmation>
  );
}
