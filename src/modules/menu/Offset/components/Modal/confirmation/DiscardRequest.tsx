/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Text } from "@mantine/core";

import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
import Confirmation from "@shared/ui/modals/confirmation";

import { useOffsetStore } from "../../../store";
import { useEditRequestOffForm, useFileOnBehalfRequestOffForm, useNewRequestOffForm } from "@shared/hooks/useForm/OFF";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { discard, discardTitle } from "@shared/assets/data/discard-messages-confirmation.json";
import { OffsetItemsValue } from "../../../models/response";

type NewRequestFormValues = ReturnType<typeof useNewRequestOffForm>;
type NewFilingsFormValues = ReturnType<typeof useFileOnBehalfRequestOffForm>;
type EditFilingsFormValues = ReturnType<typeof useEditRequestOffForm>;

interface DiscardRequestProps extends ModalProps {
  newForm: NewRequestFormValues;
  fileOnBehalfForm?: NewFilingsFormValues;
  editForm?: EditFilingsFormValues;
}

export default function DiscardRequest({ opened, newForm, fileOnBehalfForm, editForm }: DiscardRequestProps) {
  const {
    openDialog,
    setSelectedEmployee,
    setOpenConfirmation,
    setOpenDialog,
    setOffDate,
    setEmployee,
    setFiles,
    setSingleItem,
    setSelectedOffDate,
  } = useOffsetStore();

  const onHandleDiscard = () => {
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
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Empty);
    newForm.reset();
    fileOnBehalfForm?.reset();
    editForm?.reset();
    setEmployee({ id: 0, name: "" });
    setSelectedEmployee([EmployeeValues]);
    setOffDate({ offDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
    setSingleItem(OffsetItemsValue);
    setSelectedOffDate(null);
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
      yes={{ onClick: () => onHandleDiscard(), title: `${title}` }}
      no={{ onClick: () => onHandleContinue(), title: "Continue Editing" }}
    />
  );
}
