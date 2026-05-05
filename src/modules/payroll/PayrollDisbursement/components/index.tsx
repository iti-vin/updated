import { ModalNames } from "@shared/assets/enums/Modal";
import { usePayrollDisbursementStore } from "../store";
import SuccessAlert from "./Modal/Alert/SuccesAlert";
import { OnHoldPayrollModal } from "./Modal/confirmation/OnHoldPayrollModal";
import { Text } from "@mantine/core";
import { ReleasePayrollModal } from "./Modal/confirmation/ReleasePayrollModal";
import { RemoveHoldPayrollModal } from "./Modal/confirmation/RemoveHoldPayrollModal";

export function Modal() {
  const { setOpenAlert, openAlert } = usePayrollDisbursementStore();
  return (
    <>
      <ReleasePayrollModal />
      <OnHoldPayrollModal />
      <RemoveHoldPayrollModal />
      <SuccessAlert
        opened={openAlert === ModalNames.OnHoldSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Hold!"
        message={
          <Text>
            The payroll of 5 employees has been <br /> successfully placed on hold.
          </Text>
        }
      />
      <SuccessAlert
        opened={openAlert === ModalNames.ReleaseSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Released!"
        message={
          <Text>
            The payroll of 5 employees has been <br /> successfully released.
          </Text>
        }
      />
      <SuccessAlert
        opened={openAlert === ModalNames.RemoveHoldSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Removed!"
        message={
          <Text>
            The payroll of 5 employees has been <br /> successfully remove from hold.
          </Text>
        }
      />
    </>
  );
}
