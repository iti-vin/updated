import Container from "@/layout/main/container";
import { HeaderAction } from "../components/layout/Header";
import { PanelNavList } from "../constant";
import { IconCircleMinus } from "@tabler/icons-react";
import { Container as Filter } from "../components/layout/Filter/Container";
import Table from "../components/layout/Table";
import data from "../data/json/payroll-disbursement.json";
import { Pagination } from "../../PayrollProcessing/components";
import StatusChip from "@shared/ui/display/StatusChip";
import { usePayrollDisbursementStore } from "../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { Modal } from "../components";

interface PageProps {
  panel?: PanelNavList;
}
export function OnHoldPage({ panel = PanelNavList.OnHold }: PageProps) {
  const { setOpenConfirmation, selectedRecords } = usePayrollDisbursementStore();
  return (
    <Container>
      <HeaderAction
        label="Payroll Disbursement"
        rightIcon={<IconCircleMinus />}
        rightLabelBtn="Remove from Hold"
        rightOnClick={() => setOpenConfirmation(ModalNames.RemoveHoldConfirmation)}
        rightDisabled={selectedRecords.length === 0}
        panel={panel}
      />
      <Filter />
      <Table
        panel={panel}
        records={data.onHoldItems}
        columns={[
          { accessor: "employeeCode", title: "Employee Code" },
          { accessor: "employeeName" },
          { accessor: "amount", title: "Amount" },
          { accessor: "payDate", title: "Pay Date" },
          { accessor: "paymentMode", title: "Payment Mode" },
          { accessor: "holdDate", title: "Hold Date " },
          { accessor: "holdReason", title: "Hold Reason" },
          { accessor: "status", title: "Status", render: (row) => <StatusChip value={row.status} /> },
        ]}
      />
      <Pagination
        total={data.pendingReleaseItems.length}
        pageSize={1}
        recordsLength={data.pendingReleaseItems.length}
        currentPage={1}
        sortFilter={{}}
        storedFilters={{}}
        time={""}
      />
      <Modal />
    </Container>
  );
}
