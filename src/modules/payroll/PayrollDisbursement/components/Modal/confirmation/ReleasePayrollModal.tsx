import { Select } from "@shared/components";
import Confirmation from "@shared/ui/modals/confirmation";
import { usePayrollDisbursementStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { Checkbox, Flex, Stack, Text, Tooltip } from "@mantine/core";
import { IconInfoCircleFilled } from "@tabler/icons-react";
import { useState } from "react";

export function ReleasePayrollModal() {
  const [checked, setChecked] = useState<boolean>(false);
  const [paymentMode, setPaymentMode] = useState<string | null>(null);
  const [newPaymentMode, setNewPaymentMode] = useState<string | null>(null);
  const { setOpenConfirmation, setOpenAlert, openConfirmation } = usePayrollDisbursementStore();
  const handleClose = () => setOpenConfirmation(ModalNames.Empty);
  const isReleaseDisabled = !checked ? !paymentMode : !newPaymentMode;

  return (
    <Confirmation
      opened={openConfirmation === ModalNames.ReleaseConfirmation}
      onClose={handleClose}
      title="Release Payroll?"
      variant="warning"
      description={<p>The payroll of 5 employees will be released.</p>}
      children={
        <Stack>
          <Select
            withAsterisk
            label="Payment Mode"
            placeholder="Select hold reason"
            data={[
              { label: "Bank", value: "bank" },
              { label: "Cheque", value: "cheque" },
            ]}
            value={paymentMode}
            onChange={setPaymentMode}
            disabled={checked}
          />
          <Stack>
            <Flex className="items-center gap-2">
              <Checkbox
                label="Overide payment mode"
                checked={checked}
                onChange={(e) => {
                  const isChecked = e.currentTarget.checked;
                  setChecked(isChecked);

                  if (isChecked) {
                    setPaymentMode(null);
                    return;
                  }
                  setNewPaymentMode(null);
                }}
              />
              <Tooltip
                label={
                  <Text>
                    Overide is only applicable for <br /> employees with bank payment <br /> mode. Use this if you will
                    release their <br />
                    pay manually via cash or check.
                  </Text>
                }>
                <IconInfoCircleFilled size={18} className="text-[var(--grayish)]" />
              </Tooltip>
            </Flex>
            {checked && (
              <Select
                withAsterisk
                label="New Payment Mode"
                placeholder="Select hold reason"
                data={[{ label: "Cash", value: "cash" }]}
                value={newPaymentMode}
                onChange={setNewPaymentMode}
              />
            )}
          </Stack>
        </Stack>
      }
      yes={{
        onClick: () => {
          setOpenConfirmation(ModalNames.Empty);
          setOpenAlert(ModalNames.ReleaseSuccess);
        },
        title: "Release",
      }}
      disabled={isReleaseDisabled}
      no={{ onClick: handleClose, title: "Cancel" }}
    />
  );
}
