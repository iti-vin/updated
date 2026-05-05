import { Stack, Text } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { useEmployeeMovementStore } from "../../store";
import { useSingleMovement } from "../hooks/useMutation";

interface SaveRecordProps extends ModalProps {}

export default function SaveRecord(props: SaveRecordProps) {
  const { formData, setOpenModal, setCurrentStep, setSelectedMovements } = useEmployeeMovementStore();

  const handleSubmit = () => {
    setOpenModal("SuccessRecord");
    setSelectedMovements([]);
    setCurrentStep(1);
  };

  const { mutate: newMovement, isPending } = useSingleMovement({
    formData: formData,
    onSuccess: handleSubmit,
  });
  return (
    <Confirmation
      opened={props.opened}
      onClose={props.onClose}
      variant="warning"
      title="Save Record?"
      isLoading={isPending}
      yes={{ onClick: newMovement, title: "Save" }}
      no={{ onClick: () => setOpenModal("NewRecord"), title: "Back" }}>
      <Stack className="w-full h-full gap-0 items-center">
        <Text>Are you sure you want to save this employee</Text>
        <Text>movement record? All changes will be saved.</Text>
      </Stack>
    </Confirmation>
  );
}
