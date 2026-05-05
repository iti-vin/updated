import { useIncomeDeductionStore } from "@/modules/payroll/IncomeDeduction/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { Button, Modal, TabModal } from "@shared/components";
import { OverviewTab } from "./components/Overview";
import { EmployeeListTab } from "./components/EmployeeListTab";

export function ViewDetailsModal() {
  const { openDialog, setOpenDialog } = useIncomeDeductionStore();

  const tabItems = [
    { value: "overview", label: "Overview", component: <OverviewTab /> },
    { value: "employeeList", label: "Employee List", component: <EmployeeListTab /> },
  ];

  return (
    <Modal
      opened={openDialog === ModalNames.View}
      onClose={() => setOpenDialog(ModalNames.Empty)}
      header="Income and Deduction"
      footer={<Button variant="gradient" children="Cancel Record" />}>
      <TabModal tabs={tabItems} value="overview" />
    </Modal>
  );
}
