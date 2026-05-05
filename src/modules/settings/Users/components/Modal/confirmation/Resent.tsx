import { ModalProps, Stack, Text } from "@mantine/core";
import Confirmation from "@shared/ui/modals/confirmation";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useUserStore } from "../../../store/store";

// import { useCreateRequestLeave } from "../../../hooks/useMutation";

export default function Resent({ opened, onClose }: ModalProps) {
  const { setOpenDialog, setOpenAlert, setOpenConfirmation } = useUserStore();

  //   const { mutate: createLeave, isPending } = useCreateRequestLeave({
  //     formData: formData,
  //     onSuccess: () => onHandleSubmit(),
  //   });

  const onHandleSubmit = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.ResentSuccess);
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
      title="Resend Invitation?"
      //   isLoading={isPending}
      yes={{ onClick: () => onHandleSubmit(), title: "Save" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full text-center ">
        <Text>The invitation email will be sent again with their login details and activation link</Text>
      </Stack>
    </Confirmation>
  );
}
