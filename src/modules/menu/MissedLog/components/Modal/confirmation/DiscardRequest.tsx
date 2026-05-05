/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import {
  filingRequestMLValues,
  useEditMissedLogForm,
  useFilingOnBehalfForm,
  useNewMissedLogForm,
} from "@shared/hooks/useForm/ML";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { FileName } from "../../../constant";
import { discard, discardTitle } from "shared/assets/data/discard-messages-confirmation.json";

type NewRequestFormValues = ReturnType<typeof useNewMissedLogForm>;
type OnBehalfFormValues = ReturnType<typeof useFilingOnBehalfForm>;
type EditFormValues = ReturnType<typeof useEditMissedLogForm>;

interface IDiscardRequest {
  opened: boolean;
  newForm?: NewRequestFormValues;
  onBehalfForm?: OnBehalfFormValues;
  editForm?: EditFormValues;
}

export default function DiscardRequest({ opened, newForm, onBehalfForm, editForm }: IDiscardRequest) {
  const { setOpenConfirmation, setOpenDialog, openDialog, setRequestData, ...props } = useMissedLogStore();
  const { setSelectedRecords, setEmployee } = useEmployeeListStore();

  const onHandleDiscardRequest = () => {
    if (openDialog === ModalNames.New) {
      newForm?.reset();
      props.clearFiles(FileName.New);
    }

    if (openDialog === ModalNames.OnBehalf) {
      onBehalfForm?.reset();

      props.clearFiles(FileName.OnBehalf);
    }

    if (openDialog === ModalNames.Edit) {
      props.setIsEditDiscarded(true);
      props.clearFiles(FileName.Edit);
      editForm?.reset();
    }

    setEmployee({ id: 0, name: "" });
    setSelectedRecords([EmployeeValues]);
    setRequestData(filingRequestMLValues);
    props.setError("");
    setOpenDialog(ModalNames.View);

    setOpenConfirmation("");
    setOpenDialog("");
  };
  const isEdit = openDialog === ModalNames.Edit;
  const title = isEdit ? discardTitle.edit : discardTitle.create;

  return (
    <Confirmation
      opened={opened}
      onClose={() => {
        setOpenConfirmation(ModalNames.Empty);
      }}
      variant="warning"
      title={`${title}?`}
      yes={{ onClick: onHandleDiscardRequest, title: `${title}` }}
      no={{ onClick: () => setOpenConfirmation(ModalNames.Empty), title: "Continue Editing" }}
      description={<Text className="text-center whitespace-pre-line">{isEdit ? discard.edit : discard.create}</Text>}
    />
  );
}
