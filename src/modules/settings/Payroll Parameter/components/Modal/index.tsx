import NewHoliday from "./dialog/NewPayrollParameter";
import { usePayrollParameterStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import ViewDetails from "./dialog/ViewDetails";
import EditPayrollParameter from "./dialog/EditPayrollParameter";
import SummaryNewPayrollParameter from "./confirmation/SummaryNewPayrollParameter";
import SuccessAlert from "./alert/Success";
import SummaryEditPayrollParameter from "./confirmation/SummaryEditPayrollParameter";
import DiscardPayrollParameter from "./confirmation/DiscardPayrollParameter";
import { useEditPayrollParameterForm, useNewPayrollParameterForm } from "@shared/hooks/useForm/PayrollParameter";

export default function Modal() {
  const newForm = useNewPayrollParameterForm();
  const editForm = useEditPayrollParameterForm();
  const { openDialog, setOpenDialog, setOpenConfirmation, openConfirmation, openAlert, setOpenAlert } =
    usePayrollParameterStore();

  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);

  return (
    <>
      <NewHoliday
        opened={openDialog === ModalNames.New}
        onClose={() => setOpenDialog(ModalNames.Empty)}
        newForm={newForm}
      />
      <SummaryNewPayrollParameter
        opened={openConfirmation === ModalNames.RequestConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        newForm={newForm}
      />

      <EditPayrollParameter opened={openDialog === ModalNames.Edit} onClose={onCloseDialog} editForm={editForm} />
      <SummaryEditPayrollParameter
        opened={openConfirmation === ModalNames.DetailsConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        editForm={editForm}
      />

      <ViewDetails opened={openDialog === ModalNames.View} onClose={onCloseDialog} />

      <DiscardPayrollParameter
        opened={openConfirmation === ModalNames.DiscardConfirmation}
        newForm={newForm}
        editForm={editForm}
      />

      <SuccessAlert
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Saved"
        message="The payroll parameter has been successfully saved."
      />

      <SuccessAlert
        opened={openAlert === ModalNames.UpdateSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Updated"
        message="The payroll parameter has been successfully updated."
      />
    </>
  );
}
