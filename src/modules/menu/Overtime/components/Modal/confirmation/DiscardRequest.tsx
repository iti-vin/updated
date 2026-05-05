/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useOvertimeStore } from "../../../store";
import { ModalProps } from "@shared/assets/types/Modal";
import { useNewRequestOTForm, useEditRequestOTForm, useFileOnBehalfRequestOTForm } from "@shared/hooks/useForm/OT";
import { ModalNames } from "@shared/assets/enums/Modal";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { OvertimeItemsValue, suggestedOvertimeDate } from "../../../models/response";

type NewRequestFormValues = ReturnType<typeof useNewRequestOTForm>;
type EditRequestFormValues = ReturnType<typeof useEditRequestOTForm>;
type NewFilingsFormValues = ReturnType<typeof useFileOnBehalfRequestOTForm>;

interface DiscardRequestProps extends ModalProps {
  newForm: NewRequestFormValues;
  editForm?: EditRequestFormValues;
  fileOnBehalfForm?: NewFilingsFormValues;
}

export default function DiscardRequest({ opened, onClose, newForm, ...props }: DiscardRequestProps) {
  const {
    setOpenConfirmation,
    openDialog,
    setOpenDialog,
    setOtDate,
    setEmployee,
    setFiles,
    setSelectedEmployee,
    setSingleItem,
    setError,
    setSelectedOtDate,
  } = useOvertimeStore();

  const onHandleDiscard = () => {
    setSelectedOtDate(suggestedOvertimeDate["items"][0]);
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Empty);
    setEmployee({ id: 0, name: "" });
    if (openDialog === ModalNames.New) {
      newForm?.reset();
      setFiles("new", []);
    } else if (openDialog === ModalNames.Edit) {
      props.editForm?.reset();
      setFiles("edit", []);
    } else if (openDialog === ModalNames.OnBehalf) {
      props.fileOnBehalfForm?.reset();
      setFiles("onBehalf", []);
    } else undefined;
    setError("");
    setOtDate({ otDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
    setSelectedEmployee([EmployeeValues]);
    setSingleItem(OvertimeItemsValue);
  };

  const onHandleContinue = () => {
    setOpenConfirmation(ModalNames.Empty);
  };

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleContinue}
      variant="warning"
      title="Discard Request?"
      description={
        <Text className="text-center whitespace-pre-line">
          {`There are unsaved changes.\nClosing now will discard all changes.`}
        </Text>
      }
      yes={{ onClick: () => onHandleDiscard(), title: "Discard" }}
      no={{ onClick: () => onHandleContinue(), title: "Continue Editing" }}
    />
  );
}
