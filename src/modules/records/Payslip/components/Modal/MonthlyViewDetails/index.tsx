import { ModalProps, ScrollArea, Stack } from "@mantine/core";
import { Button, Modal } from "@shared/components";
import { TimeKeepingTable, CompanyDetails, PayslipTable } from "./components/PayslipDetails/components";
import { usePayslipStore } from "../../../store";
import EmployeeDetails from "./components/PayslipDetails/components/EmployeeDetails";

interface IViewDetails extends ModalProps {
  opened: boolean;
  onClose: () => void;
}
export default function MonthlyViewDetails({ opened, onClose }: IViewDetails) {
  const { selectedId } = usePayslipStore();

  return (
    <Modal
      header="Monthly Payslip"
      opened={opened}
      onClose={onClose}
      footer={
        <Button onClick={() => {}} variant="gradient" className="uppercase">
          Download PDF
        </Button>
      }>
      <ScrollArea h={650} type="never">
        <Stack gap={24}>
          <CompanyDetails employeeId={selectedId} />

          <EmployeeDetails id={selectedId} />
          <PayslipTable id={selectedId} />
          <TimeKeepingTable id={selectedId} />
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
