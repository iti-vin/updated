/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useSchedulerSetupStore } from "../../../store/store";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";

interface IDiscard {
  opened: boolean;
}

export default function Discard({ opened }: IDiscard) {
  const { setOpenConfirmation, setOpenDialog, openDialog } = useSchedulerSetupStore();
  const { setEmployees } = useEmployeeListStore();

  const onHandleDiscard = () => {
    setOpenConfirmation("");
    setOpenDialog("");

    if (openDialog === ModalNames.New) {
      setEmployees([]);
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
