/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTable } from "@shared/components";

import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { EmployeeMovementItems, EmployeeMovementResponse } from "../hooks/types";
import StatusChip from "@shared/ui/display/StatusChip";
import { DataTableSortStatus } from "mantine-datatable";
import { useEmployeeMovementStore } from "../../store";

interface Props {
  onClickRow?: () => void;
  data: EmployeeMovementResponse;
  isLoading?: boolean;
  isFetching?: boolean;
  sortStatus?: DataTableSortStatus<EmployeeMovementItems>;
  handleSortChange?: (status: DataTableSortStatus<EmployeeMovementItems>) => void;
}

interface RowData {
  event: React.MouseEvent;
  index: number;
  record: EmployeeMovementItems;
}

export default function EmployeeMovementDataTable(props: Props) {
  const { setViewItems } = useEmployeeMovementStore();
  return (
    <DataTable<EmployeeMovementItems>
      idAccessor="documentNo"
      withTableBorder={false}
      records={props.data && props.data.items}
      isLoading={props.isLoading && props.isFetching}
      sortStatus={props.sortStatus!}
      setSortStatus={props.handleSortChange}
      onRowClick={(row: RowData) => {
        setViewItems(row.record);
      }}
      columns={[
        { accessor: "documentNo", title: "Document No", sortable: true, render: (row: any) => row.movement.documentNo },
        {
          accessor: "dateTransaction",
          title: "Transaction Date",
          sortable: true,
          render: (row: any) => DateTimeUtils.dateDefaultToHalfMonthWord(row.movement.dateTransaction),
        },
        {
          accessor: "code",
          title: "Employee Code",
          sortable: true,
          render: (row: any) => row.code,
        },
        { accessor: "name", width: "250px", title: "Employee Name", render: (row: any) => row.name },
        {
          accessor: "movementType",
          title: "Movement Type",
          width: "180px",
          sortable: true,
          render: (row: any) => row.movement.movementType.name,
        },
        { accessor: "remarks", title: "Remarks", width: "400px", render: (row: any) => row.movement.reason },
        {
          accessor: "docStatus",
          title: "Status",
          textAlign: "center",
          width: "150px",
          sortable: true,
          render: (row: any) => <StatusChip value={row.movement.docStatus.name} />,
        },
      ]}
    />
  );
}
