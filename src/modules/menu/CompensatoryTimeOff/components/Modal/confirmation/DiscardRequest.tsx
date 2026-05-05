/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useCTOStore } from "../../../store";
import {
  ctoRequestValues,
  useEditRequestCTOForm,
  useFilingOnBehalfForm,
  useNewRequestCTOForm,
} from "@shared/hooks/useForm/CTO";
import { ModalProps } from "@shared/assets/types/Modal";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { ModalNames } from "@shared/assets/enums/Modal";
import { discard, discardTitle } from "@shared/assets/data/discard-messages-confirmation.json";

type NewRequestFormValues = ReturnType<typeof useNewRequestCTOForm>;
type FilingOnBehalForm = ReturnType<typeof useFilingOnBehalfForm>;
type EditRequestFormValues = ReturnType<typeof useEditRequestCTOForm>;
interface IDiscardRequest extends ModalProps {
  newForm: NewRequestFormValues;
  editForm: EditRequestFormValues;
  fileOnBehalfForm: FilingOnBehalForm;
}

export default function DiscardRequest({ opened, newForm, editForm, fileOnBehalfForm }: IDiscardRequest) {
  const {
    setOpenConfirmation,
    openDialog,
    setOpenDialog,
    setRequestData,
    setTwoDate,
    setFiles,
    setEmployee,
    setSelectedEmployee,
    setTrigger,
  } = useCTOStore();

  const onHandleDiscardRequest = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Empty);
    newForm.reset();
    setRequestData(ctoRequestValues);
    fileOnBehalfForm.reset();
    setTwoDate([null, null]);
    if (openDialog === ModalNames.New) {
      newForm?.reset();
      setFiles("new", []);
    } else if (openDialog === ModalNames.Edit) {
      editForm?.reset();
      setFiles("edit", []);
    } else if (openDialog === ModalNames.OnBehalf) {
      fileOnBehalfForm?.reset();
      setFiles("onBehalf", []);
    } else undefined;
    setTrigger(false);
    setEmployee({ id: 0, name: "" });
    setSelectedEmployee([EmployeeValues]);
  };

  const onHandleContinue = () => {
    setOpenConfirmation(ModalNames.Empty);
  };

  const isEdit = openDialog === ModalNames.Edit;
  const title = isEdit ? discardTitle.edit : discardTitle.create;

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleContinue}
      variant="warning"
      title={`${title}?`}
      description={<Text className="text-center whitespace-pre-line">{isEdit ? discard.edit : discard.create}</Text>}
      yes={{ onClick: () => onHandleDiscardRequest(), title: `${title}` }}
      no={{ onClick: () => onHandleContinue(), title: "Continue Editing" }}
    />
  );
}
