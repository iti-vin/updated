import { ModalProps, Stack } from "@mantine/core";
import Confirmation from "@shared/ui/modals/confirmation";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useUserGroupStore } from "../../../store/store";
import { useNewUserGroupForm } from "@shared/hooks/useForm/UserGroup";

// import { useCreateRequestLeave } from "../../../hooks/useMutation";

type NewFormValues = ReturnType<typeof useNewUserGroupForm>;

interface SummaryNewProps extends ModalProps {
  newForm: NewFormValues;
}

export default function SummaryNew({ opened, onClose, newForm }: SummaryNewProps) {
  const { setOpenDialog, setOpenAlert, setOpenConfirmation, userGroupData } = useUserGroupStore();

  //   const { mutate: createLeave, isPending } = useCreateRequestLeave({
  //     formData: formData,
  //     onSuccess: () => onHandleSubmit(),
  //   });

  const onHandleSubmit = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    newForm.reset();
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
      <Stack className="w-full h-full p-4 ">
        <Details direction="row" label="User Group Name:" value={userGroupData.userGroupName} />
        <Details direction="row" label="Reference Group:" value={userGroupData.referenceGroup || "-"} />
        <Details direction="row" label="Description" value={userGroupData.description} />
      </Stack>
    </Confirmation>
  );
}
