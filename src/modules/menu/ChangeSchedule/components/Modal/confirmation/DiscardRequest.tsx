/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { useChangeOfScheduleStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { EditFormProps, NewFormProps, OnBehalfFormProps } from "../../../models/form.types";
import { FileName } from "../../../constant";
import { discard, discardTitle } from "@shared/assets/data/discard-messages-confirmation.json";
import { actionBtn } from "@shared/assets/data/modal-name-action-label-btn.json";
interface IDiscardRequest {
  opened: boolean;
  newForm?: NewFormProps;
  onBehalfForm?: OnBehalfFormProps;
  editForm?: EditFormProps;
}

export default function DiscardRequest({ opened, newForm, onBehalfForm, editForm }: IDiscardRequest) {
  const {
    setOpenConfirmation,
    openDialog,
    setSelectedScheduleRecord,
    isRestDayFieldFn,
    setIsRestDayChecked,
    setCOSPeriod,
    setOpenDialog,
    ...props
  } = useChangeOfScheduleStore();

  const { setSelectedRecords, setEmployee } = useEmployeeListStore();

  const onHandleDiscardRequest = () => {
    setOpenConfirmation("");
    setOpenDialog("");
    setSelectedScheduleRecord([]);
    setCOSPeriod([null, null]);

    setIsRestDayChecked(false);
    isRestDayFieldFn?.(false);
    if (openDialog === ModalNames.New) {
      newForm?.reset();
      props.clearFiles(FileName.New);
    }

    if (openDialog === ModalNames.Edit) {
      props.setIsEditDiscarded(true);
      props.clearFiles(FileName.Edit);
      editForm?.reset();
    }

    if (openDialog === ModalNames.OnBehalf) {
      onBehalfForm?.reset();
      props.clearFiles(FileName.OnBehalf);
    }
    setEmployee({ id: 0, name: "" });
    setSelectedRecords([EmployeeValues]);

    props.setError("");
  };

  const handleClose = () => {
    setOpenConfirmation("");
  };

  const isEdit = openDialog === ModalNames.Edit;
  const title = isEdit ? discardTitle.edit : discardTitle.create;

  return (
    <Confirmation
      opened={opened}
      onClose={handleClose}
      variant="warning"
      title={`${title}?`}
      yes={{ onClick: onHandleDiscardRequest, title: `${title}` }}
      no={{ onClick: handleClose, title: actionBtn.continueEditing }}
      description={<Text className="text-center whitespace-pre-line">{isEdit ? discard.edit : discard.create}</Text>}
    />
  );
}
