import { Select } from "@shared/components";
import Confirmation from "@shared/ui/modals/confirmation";
import { usePayrollDisbursementStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useState } from "react";

export function OnHoldPayrollModal() {
  const { setOpenConfirmation, setOpenAlert, openConfirmation } = usePayrollDisbursementStore();
  const handleClose = () => setOpenConfirmation(ModalNames.Empty);
  const [selectReason, setSelectReason] = useState<string | null>(null);
  return (
    <Confirmation
      opened={openConfirmation === ModalNames.OnHoldConfirmation}
      onClose={handleClose}
      title="Hold Payroll?"
      variant="warning"
      description={
        <p>
          The payroll of 5 employees will be placed on <br /> hold for the cutoff May 1–15, 2025. <br /> Please select
          the reason below.
        </p>
      }
      children={
        <Select
          withAsterisk
          label="Hold Reason"
          placeholder="Select hold reason"
          data={[
            { label: "Resignation", value: "resignation" },
            { label: "Preventive Suspension", value: "preventiveSuspension" },
            { label: "On Leave", value: "onLeave" },
            { label: "Others", value: "others" },
          ]}
          value={selectReason}
          onChange={setSelectReason}
        />
      }
      yes={{
        onClick: () => {
          setOpenConfirmation(ModalNames.Empty);
          setOpenAlert(ModalNames.OnHoldSuccess);
        },
        title: "Hold",
      }}
      disabled={!selectReason}
      no={{ onClick: handleClose, title: "Cancel" }}
    />
  );
}
