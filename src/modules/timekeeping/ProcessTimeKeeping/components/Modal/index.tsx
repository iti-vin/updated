import { useNewRecordProcessTkForm, useUpdateVerifyRecordProcessTkForm } from "@shared/hooks/useForm/ProcessTk";
import { NewRecordModal } from "./dialog/NewRecordModal";

import DiscardRequest from "./confirmation/DiscardRequest";
import SummaryRequest from "./confirmation/SummaryRequest";
import { useProcessTkStore } from "../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import Success from "./alert/Success";
import { ViewDetailsModal } from "./dialog/ViewDetailsModal";
import { UpdateSuccesConfirmation } from "./confirmation/UpdateSuccessConfirmation";
import { ActionType, UpdateSummaryRequest } from "./confirmation/UpdateSummaryRequest";

export function Modal() {
  const newRequestForm = useNewRecordProcessTkForm();
  const updateRequestForm = useUpdateVerifyRecordProcessTkForm();
  const { openDialog, openConfirmation, openAlert, setOpenAlert } = useProcessTkStore();

  return (
    <>
      <ViewDetailsModal opened={openDialog === ModalNames.View} updateForm={updateRequestForm} />
      <NewRecordModal newForm={newRequestForm} opened={openDialog === ModalNames.NewRecord} />
      <DiscardRequest newForm={newRequestForm} opened={openConfirmation === ModalNames.DiscardConfirmation} />
      <SummaryRequest newForm={newRequestForm} opened={openConfirmation === ModalNames.RequestConfirmation} />

      <UpdateSummaryRequest
        opened={openConfirmation === ModalNames.UpdateSummaryConfirmation}
        newForm={updateRequestForm}
        actionType={ActionType.Update}
      />

      <UpdateSummaryRequest
        opened={openConfirmation === ModalNames.VerifySummaryConfirmation}
        newForm={updateRequestForm}
        actionType={ActionType.Verify}
      />

      <UpdateSummaryRequest
        opened={openConfirmation === ModalNames.CancelSummaryConfirmation}
        newForm={updateRequestForm}
        actionType={ActionType.Cancel}
      />

      <Success
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Request Submitted"
        message="Your Application has been successfully submitted!"
      />
      <UpdateSuccesConfirmation opened={openConfirmation === ModalNames.UpdateSuccess} />
    </>
  );
}
