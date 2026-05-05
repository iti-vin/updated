/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useProcessTkStore } from "@/modules/timekeeping/ProcessTimeKeeping/store";
import { NewRecordProcessTkValues, useNewRecordProcessTkForm } from "@shared/hooks/useForm/ProcessTk";
import { ModalNames } from "@shared/assets/enums/Modal";

type NewRequestFormValues = ReturnType<typeof useNewRecordProcessTkForm>;

interface DiscardRequestProps {
  newForm: NewRequestFormValues;
  opened: boolean;
}

export default function DiscardRequest({ newForm, opened }: DiscardRequestProps) {
  const { setOpenConfirmation, setOpenDialog, setRequestData } = useProcessTkStore();

  const onHandleDiscardRequest = () => {
    setOpenConfirmation("");
    newForm.reset();
    setRequestData(NewRecordProcessTkValues);
  };

  const handleClose = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.NewRecord);
  };
  return (
    <Confirmation
      opened={opened}
      onClose={handleClose}
      variant="warning"
      title="Discard Request?"
      description={
        <Text>
          You haven't submitted this request yet. <br /> Closing now will discard your application
        </Text>
      }
      yes={{ onClick: () => onHandleDiscardRequest(), title: "DISCARD REQUEST" }}
      no={{
        onClick: handleClose,
        title: "CONTINUE EDITING",
      }}
    />
  );
}
