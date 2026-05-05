import { ModalProps, ScrollArea } from "@mantine/core";
import { Button, Modal } from "@shared/components";
import CompanyDetails from "../../CompanyDetails";
import EmployeeDetails from "./components/EmployeeDatails";
import { usePayslipStore } from "../../../store";
import TimeKeepingTable from "./components/TimeKeepingTable";

interface IViewDetails extends ModalProps {
  opened: boolean;
  onClose: () => void;
}
export default function ThirteenthDetails({ opened, onClose }: IViewDetails) {
  const { selectedId } = usePayslipStore();
  return (
    <Modal
      header="13th Month Payslip"
      opened={opened}
      onClose={onClose}
      footer={
        <Button onClick={() => {}} variant="gradient" className="uppercase">
          Download PDF
        </Button>
      }>
      <ScrollArea h={650} type="never">
        <CompanyDetails employeeId={selectedId} />
        <EmployeeDetails id={selectedId} />
        <TimeKeepingTable id={selectedId} />
      </ScrollArea>
    </Modal>
  );
}
