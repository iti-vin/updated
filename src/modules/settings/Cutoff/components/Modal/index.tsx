import { useEditCutoffForm, useNewCutoffForm } from "@shared/hooks/useForm/Cutoff";
import NewCutoff from "./dialog/NewCutoff";
import { useCutoffStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import ViewDetails from "./dialog/ViewDetails";
import EditCutoff from "./dialog/EditCutoff";
import SummaryNewCutoff from "./confirmation/SummaryNewCutoff";
import SuccessAlert from "./alert/Success";
import SummaryEditCutoff from "./confirmation/SummaryEditCutoff";
import SummaryOpenCutoff from "./confirmation/SummaryOpenCutoff";
import DiscardCutoff from "./confirmation/DiscardCutoff";

export default function Modal() {
  const newForm = useNewCutoffForm();
  const editForm = useEditCutoffForm();
  const { openDialog, setOpenDialog, setOpenConfirmation, openConfirmation, openAlert, setOpenAlert } = useCutoffStore();

  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);

  return (
    <>
      <NewCutoff opened={openDialog === ModalNames.New} onClose={() => setOpenDialog(ModalNames.Empty)} newForm={newForm} />
      <SummaryNewCutoff opened={openConfirmation === ModalNames.RequestConfirmation} onClose={() => setOpenConfirmation(ModalNames.Empty)} newForm={newForm} />

      <EditCutoff opened={openDialog === ModalNames.Edit} onClose={onCloseDialog} editForm={editForm} />
      <SummaryEditCutoff opened={openConfirmation === ModalNames.DetailsConfirmation} onClose={() => setOpenConfirmation(ModalNames.Empty)} editForm={editForm} />

      <SummaryOpenCutoff opened={openConfirmation === ModalNames.OpenRecordCutoffConfirmation} onClose={() => setOpenConfirmation(ModalNames.Empty)} />

      <ViewDetails opened={openDialog === ModalNames.View} onClose={onCloseDialog} />

      <DiscardCutoff opened={openConfirmation === ModalNames.DiscardConfirmation} newForm={newForm} editForm={editForm} />

      <SuccessAlert
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Saved"
        message="The cutoff period has been successfully saved."
      />

      <SuccessAlert
        opened={openAlert === ModalNames.UpdateSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Updated"
        message="The cutoff period has been successfully updated."
      />

      <SuccessAlert
        opened={openAlert === ModalNames.OpenSucess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Opened"
        message="The cutoff period has been successfully opened."
      />
    </>
  );
}
