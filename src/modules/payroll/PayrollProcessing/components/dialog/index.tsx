import PayrollProcessingNewRecord from "./NewRecordModal";
import { ViewRecordModal } from "./ViewRecordModal";
import GenerateSummaryDetails from "./GenerateSummaryDetails";
import { useNewRecordProcessPayrollForm } from "@shared/hooks/useForm/ProcessPayroll";
import SuccessAlert from "./SuccessAlert";
import { usePayrollProcessingStore } from "../store/main";

export function Modal() {
  const newForm = useNewRecordProcessPayrollForm();
  const { openSuccess, setOpenSuccess } = usePayrollProcessingStore();
  return (
    <>
      <ViewRecordModal />
      <PayrollProcessingNewRecord newForm={newForm} />
      <GenerateSummaryDetails newForm={newForm} />
      <SuccessAlert
        opened={openSuccess}
        onClose={() => setOpenSuccess(true)}
        title="Request Submitted"
        message="Your Application has been successfully submitted!"
      />
    </>
  );
}
