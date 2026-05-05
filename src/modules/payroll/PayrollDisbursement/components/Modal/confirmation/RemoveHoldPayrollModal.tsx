import Confirmation from "@shared/ui/modals/confirmation";
import { usePayrollDisbursementStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";

export function RemoveHoldPayrollModal() {
  const { setOpenConfirmation, setOpenAlert, openConfirmation } = usePayrollDisbursementStore();
  const handleClose = () => setOpenConfirmation(ModalNames.Empty);
  return (
    <Confirmation
      opened={openConfirmation === ModalNames.RemoveHoldConfirmation}
      onClose={handleClose}
      title="Remove from Hold?"
      variant="warning"
      description={
        <p>
          The payroll of 5 employees will be removed <br /> from hold and moved to pending release.
        </p>
      }
      yes={{
        onClick: () => {
          setOpenConfirmation(ModalNames.Empty);
          setOpenAlert(ModalNames.RemoveHoldSuccess);
        },
        title: "Remove",
      }}
      no={{ onClick: handleClose, title: "Cancel" }}
    />
  );
}
