import { useApprovalSetupStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import ViewDetails from "./dialog/ViewDetails";
import SummaryNew from "./confirmation/SummaryNew";
import SuccessAlert from "./alert/Success";
import Discard from "./confirmation/Discard";
import { useNewApprovelSetupForm } from "@shared/hooks/useForm/ApprovalSetup";
import NewApprovalSetup from "./dialog/New";

export default function Modal() {
  const newForm = useNewApprovelSetupForm();
  const { openDialog, setOpenDialog, setOpenConfirmation, openConfirmation, openAlert, setOpenAlert } =
    useApprovalSetupStore();

  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);

  return (
    <>
      <NewApprovalSetup
        opened={openDialog === ModalNames.New}
        onClose={() => setOpenDialog(ModalNames.Empty)}
        newForm={newForm}
      />
      <SummaryNew
        opened={openConfirmation === ModalNames.RequestConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        newForm={newForm}
      />

      <ViewDetails opened={openDialog === ModalNames.View} onClose={onCloseDialog} />

      <Discard opened={openConfirmation === ModalNames.DiscardConfirmation} />

      <SuccessAlert
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Saved"
        message="The Approval Setup has been successfully saved."
      />
    </>
  );
}
