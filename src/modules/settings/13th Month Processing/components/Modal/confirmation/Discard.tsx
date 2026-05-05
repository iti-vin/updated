/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useThirteenMonthStore } from "../../../store/store";
import { useGlobalStore } from "@shared/store";
import { useEditThirteenthMonthForm, useNewThirteenthMonthForm } from "@shared/hooks/useForm/13thMonth";

type ThirteenthMonthFormValues = ReturnType<typeof useNewThirteenthMonthForm>;
type EditThirteenthMonthFormValues = ReturnType<typeof useEditThirteenthMonthForm>;

interface IDiscard {
  opened: boolean;
  newForm?: ThirteenthMonthFormValues;
  editForm?: EditThirteenthMonthFormValues;
}

export default function Discard({ opened, newForm, editForm }: IDiscard) {
  const { setOpenConfirmation, setOpenDialog, openDialog, setTriggerView } = useThirteenMonthStore();
  const { setTwoDate } = useGlobalStore();

  const onHandleDiscardRequest = () => {
    setOpenConfirmation("");
    setOpenDialog("");

    if (openDialog === ModalNames.New) {
      newForm?.reset();
    } else if (openDialog === ModalNames.Edit) {
      editForm?.reset();
      setTwoDate([null, null]);
      setTriggerView(false);
    } else undefined;
  };

  return (
    <Confirmation
      opened={opened}
      onClose={() => setOpenConfirmation(ModalNames.Empty)}
      variant="warning"
      title="Discard Changes?"
      yes={{ onClick: onHandleDiscardRequest, title: "Discard Changes" }}
      no={{ onClick: () => setOpenConfirmation(ModalNames.Empty), title: "Continue Editing" }}
      description={
        <Text>
          There are unsaved changes. <br /> Closing now will discard all changes
        </Text>
      }
    />
  );
}
