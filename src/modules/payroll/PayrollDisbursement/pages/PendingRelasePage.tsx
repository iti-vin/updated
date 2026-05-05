import Container from "@/layout/main/container";
import { HeaderAction } from "../components/layout/Header";
import { PanelNavList } from "../constant";
import { CirclePause } from "lucide-react";
import { IconCircleArrowUp } from "@tabler/icons-react";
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
export function PendingReleasePage({ panel = PanelNavList.PendingRelease }: PageProps) {
  const { setOpenConfirmation, selectedRecords } = usePayrollDisbursementStore();
  return (
    <Container>
      <HeaderAction
        label="Payroll Disbursement"
        leftLabelBtn="On Hold Payroll"
        rightLabelBtn="Release Payroll"
        leftIcon={<CirclePause />}
        rightIcon={<IconCircleArrowUp />}
        rightDisabled={selectedRecords.length === 0}
        leftDisabled={selectedRecords.length === 0}
        leftOnClick={() => setOpenConfirmation(ModalNames.OnHoldConfirmation)}
        rightOnClick={() => setOpenConfirmation(ModalNames.ReleaseConfirmation)}
        panel={panel}
      />
      <Filter />
      <Table
        panel={panel}
        records={data.pendingReleaseItems}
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
        time={""}
        sortFilter={{}}
        storedFilters={{}}
      />
      <Modal />
    </Container>
  );
}
