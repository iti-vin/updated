import Container from "@/layout/main/container";
import { HeaderAction } from "../components/layout/Header";
import { PanelNavList } from "../constant";
import { Container as Filter } from "../components/layout/Filter/Container";
import Table from "../components/layout/Table";
import data from "../data/json/payroll-disbursement.json";
import { Pagination } from "../../PayrollProcessing/components";
import StatusChip from "@shared/ui/display/StatusChip";

interface PageProps {
  panel?: PanelNavList;
}

export function ReleasedPage({ panel = PanelNavList.Released }: PageProps) {
  return (
    <Container>
      <HeaderAction label="Payroll Disbursement" panel={panel} />
      <Filter />
      <Table
        panel={panel}
        records={data.releasedItems}
        columns={[
          { accessor: "employeeCode", title: "Employee Code" },
          { accessor: "employeeName" },
          { accessor: "amount", title: "Amount" },
          { accessor: "payDate", title: "Pay Date" },
          { accessor: "paymentMode", title: "Payment Mode" },
          { accessor: "holdDate", title: "Hold Date " },
          { accessor: "holdReason", title: "Hold Reason" },
          { accessor: "dateReleased", title: "Date Released" },
          { accessor: "status", title: "Status", render: (row) => <StatusChip value={row.status} /> },
        ]}
      />
      <Pagination
        total={data.releasedItems.length}
        pageSize={1}
        recordsLength={data.releasedItems.length}
        currentPage={1}
        time={""}
        sortFilter={{}}
        storedFilters={{}}
      />
    </Container>
  );
}
