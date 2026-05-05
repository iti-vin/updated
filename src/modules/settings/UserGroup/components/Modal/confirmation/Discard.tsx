/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useUserGroupStore } from "../../../store/store";
import { useEditUserGroupForm, useNewUserGroupForm } from "@shared/hooks/useForm/UserGroup";

type NewUserGroupForm = ReturnType<typeof useNewUserGroupForm>;
type EditUserGroupForm = ReturnType<typeof useEditUserGroupForm>;

interface IDiscard {
  opened: boolean;
  newForm?: NewUserGroupForm;
  editForm?: EditUserGroupForm;
}

export default function Discard({ opened, newForm, editForm }: IDiscard) {
  const { setOpenConfirmation, setOpenDialog, openDialog, setSelectedModules, setSpecificModule } = useUserGroupStore();

  const onHandleDiscard = () => {
    setOpenConfirmation("");
    setOpenDialog("");

    if (openDialog === ModalNames.New) {
      newForm?.reset();
      setSelectedModules([]);
      setSpecificModule(null);
    } else if (openDialog === ModalNames.Edit) {
      editForm?.reset();
    } else undefined;
  };

  return (
    <Confirmation
      opened={opened}
      onClose={() => setOpenConfirmation(ModalNames.Empty)}
      variant="warning"
      title="Discard Changes?"
      yes={{ onClick: onHandleDiscard, title: "Discard Changes" }}
      no={{ onClick: () => setOpenConfirmation(ModalNames.Empty), title: "Continue Editing" }}
      description={
        <Text>
          There are unsaved changes. <br /> Closing now will discard all changes
        </Text>
      }
    />
  );
}
