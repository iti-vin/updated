/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useHolidayStore } from "../../../store/store";
import { useGlobalStore } from "@shared/store";
import { useEditHolidayForm, useNewHolidayForm } from "@shared/hooks/useForm/Holiday";

type HolidayFormValues = ReturnType<typeof useNewHolidayForm>;
type EditHolidayFormValues = ReturnType<typeof useEditHolidayForm>;

interface IDiscardCutoff {
  opened: boolean;
  newForm?: HolidayFormValues;
  editForm?: EditHolidayFormValues;
}

export default function DiscardRequest({ opened, newForm, editForm }: IDiscardCutoff) {
  const { setOpenConfirmation, setOpenDialog, openDialog, setTriggerView } = useHolidayStore();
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
