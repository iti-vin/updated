import { useIncomeDeductionStore } from "@/modules/payroll/IncomeDeduction/store";
import { Divider, Flex, ScrollArea, Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { Button, Modal, TextArea, TextInput } from "@shared/components";
import { IconDots } from "@tabler/icons-react";
import { EmployeeListSection } from "../../../EmployeeListSection";
import { useGlobalStore } from "@shared/store";

export function NewRecordModal() {
  const { setOpenDialog, openDialog } = useIncomeDeductionStore();
  const { setOpenCutoffPeriodList } = useGlobalStore();

  return (
    <Modal
      header="New Income and Deduction"
      opened={openDialog === ModalNames.NewRecord}
      onClose={() => setOpenDialog(ModalNames.Empty)}
      footer={
        <Flex gap={16}>
          <Button variant="outlineBlue">Close</Button>
          <Button variant="gradient">Save</Button>
        </Flex>
      }>
      <ScrollArea h={700} type="never">
        <Stack>
          <TextInput label="Income and Deduction Name" placeholder="Enter income deduction name" />
          <Flex className="gap-4 flex-col md:flex-row">
            <TextInput
              label="Cutoff Period Name"
              rightSection={<IconDots onClick={() => setOpenCutoffPeriodList(true)} />}
              className="w-full"
              placeholder="Select cut off period"
              withAsterisk
              onClick={() => setOpenCutoffPeriodList(true)}
              readOnly
            />
            <TextInput label="Coverage Dates" className="w-full" isDisabled readOnly />
          </Flex>

          <Flex className="gap-4 flex-col md:flex-row">
            <TextInput label="Payroll Group" className="w-full" isDisabled readOnly />
            <TextInput label="Pay Date" placeholder="MM/DD/YYYY" className="w-full" isDisabled readOnly />
          </Flex>
          <TextArea rows={4} label="Remarks" placeholder="Enter remarks" />
          <Divider color="none" />
          <EmployeeListSection />
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
