/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useNewEmployeeTimeRecordForm } from "@shared/hooks/useForm/ETR";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { useEmployeeTimeRecordStore } from "../../../store";

type NewRequestFormValues = ReturnType<typeof useNewEmployeeTimeRecordForm>;

interface DiscardRequestProps {
  opened: boolean;
  newForm?: NewRequestFormValues;
}

export default function DiscardConfirmation({ opened, newForm }: DiscardRequestProps) {
  const { setOpenConfirmation, setOpenDialog, openDialog } = useEmployeeTimeRecordStore();
  const { setSelectedRecords, setEmployee } = useEmployeeListStore();

  const onHandleDiscardRequest = () => {
    setOpenConfirmation("");
    setOpenDialog("");
    if (openDialog === ModalNames.New) {
      newForm?.reset();
    } else undefined;

    setEmployee({ id: 0, name: "" });
    setSelectedRecords([EmployeeValues]);
  };

  return (
    <Confirmation
      opened={opened}
      onClose={() => setOpenConfirmation(ModalNames.Empty)}
      variant="warning"
      title="Discard Request?"
      yes={{ onClick: onHandleDiscardRequest, title: "DISCARD REQUEST" }}
      no={{
        onClick: () => {
          setOpenConfirmation(ModalNames.Empty);
          setOpenDialog(ModalNames.New);
        },
        title: "CONTINUE EDITING",
      }}
      description={
        <Text>
          You haven't submitted this request yet. <br /> Closing now will discard your application
        </Text>
      }
    />
  );
}
