import NewHoliday from "./dialog/NewHoliday";
import { useHolidayStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import ViewDetails from "./dialog/ViewDetails";
import EditHoliday from "./dialog/EditHoliday";
import SummaryNewHoliday from "./confirmation/SummaryNewHoliday";
import SuccessAlert from "./alert/Success";
import SummaryEditHoliday from "./confirmation/SummaryEditHoliday";
import DiscardHoliday from "./confirmation/DiscardHoliday";
import { useEditHolidayForm, useNewHolidayForm } from "@shared/hooks/useForm/Holiday";

export default function Modal() {
  const newForm = useNewHolidayForm();
  const editForm = useEditHolidayForm();
  const { openDialog, setOpenDialog, setOpenConfirmation, openConfirmation, openAlert, setOpenAlert } =
    useHolidayStore();

  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);

  return (
    <>
      <NewHoliday
        opened={openDialog === ModalNames.New}
        onClose={() => setOpenDialog(ModalNames.Empty)}
        newForm={newForm}
      />
      <SummaryNewHoliday
        opened={openConfirmation === ModalNames.RequestConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        newForm={newForm}
      />

      <EditHoliday opened={openDialog === ModalNames.Edit} onClose={onCloseDialog} editForm={editForm} />
      <SummaryEditHoliday
        opened={openConfirmation === ModalNames.DetailsConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        editForm={editForm}
      />

      <ViewDetails opened={openDialog === ModalNames.View} onClose={onCloseDialog} />

      <DiscardHoliday
        opened={openConfirmation === ModalNames.DiscardConfirmation}
        newForm={newForm}
        editForm={editForm}
      />

      <SuccessAlert
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Saved"
        message="The holiday has been successfully saved."
      />

      <SuccessAlert
        opened={openAlert === ModalNames.UpdateSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Updated"
        message="The holiday has been successfully updated."
      />
    </>
  );
}
