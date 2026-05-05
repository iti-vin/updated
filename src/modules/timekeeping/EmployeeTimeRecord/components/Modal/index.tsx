import { useNewEmployeeTimeRecordForm } from "@shared/hooks/useForm/ETR";
import NewRequest from "./dialog/NewRequest";
import { useEmployeeTimeRecordStore } from "../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import SummaryRequest from "./confirmation/SummaryRequest";
import DiscardConfirmation from "./confirmation/DiscardConfirmation";
import SuccessAlert from "./alert/SuccessAlert";
import { BatchUpload } from "@shared/components/modals/batch-upload";

export default function Modal() {
  const newForm = useNewEmployeeTimeRecordForm();
  const { openDialog, setOpenDialog, setOpenConfirmation, openConfirmation, openAlert, setOpenAlert } =
    useEmployeeTimeRecordStore();
  return (
    <>
      <NewRequest
        opened={openDialog === ModalNames.New}
        onClose={() => setOpenDialog(ModalNames.Empty)}
        newRequestForm={newForm}
      />
      <BatchUpload />

      <SummaryRequest
        opened={openConfirmation === ModalNames.RequestConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        newForm={newForm}
      />
      <DiscardConfirmation opened={openConfirmation === ModalNames.DiscardConfirmation} newForm={newForm} />

      <SuccessAlert
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Request Submitted"
        message="Your Application has been successfully submitted!"
      />
    </>
  );
}
