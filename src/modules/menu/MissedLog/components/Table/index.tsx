/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Mantine Data Table Modules
import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { MissedLogItems } from "../../models/response";
import { Panel } from "@shared/assets/types/Global";
import { useMissedLogStore } from "../../store/main";
import { DataTable } from "@shared/components";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useAuthGlobalStore } from "@shared/store/auth";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useMissedLogContext } from "../../context";

interface MissedLogTableI {
  columns: DataTableColumn<MissedLogItems>[];
  records: MissedLogItems[] | undefined;
  isLoading?: boolean;
  sortStatus?: DataTableSortStatus<MissedLogItems>;
  handleSortChange?: (status: DataTableSortStatus<MissedLogItems>) => void;
  panel: Panel;
}

interface RowData {
  event: React.MouseEvent;
  index: number;
  record: MissedLogItems;
}

export default function index({ columns, records, isLoading, sortStatus, panel, handleSortChange }: MissedLogTableI) {
  const { selectedRecords, setSelectedRecords, setViewDetailsOpenDialog } = useMissedLogStore();
  const { cutOffPeriod } = useMissedLogContext();
  const { jwt } = useAuthGlobalStore();

  const isSelectable = panel === "REVIEWAL" || panel === "APPROVAL" || (panel === "FILINGS" && jwt?.CanApprove);

  const isAllSelectable = (record: MissedLogItems) => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutOffPeriod[0]?.toString()!);
    const dateFiled = DateTimeUtils.isoToDateDefault(record.filing.dateFiled?.toString()!);

    const isReviewalSelected =
      panel === "REVIEWAL" && ["Filed"].includes(record?.filing?.filingStatus?.name) && dateFiled >= cutOffStart;
    const isApprovalSelected =
      panel === "APPROVAL" &&
      ["Filed", "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
      dateFiled >= cutOffStart;
    const isFilingsSelected =
      panel === "FILINGS" &&
      ["Filed", "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
      dateFiled >= cutOffStart;

    return isReviewalSelected || isApprovalSelected || isFilingsSelected;
  };

  return (
    <DataTable<MissedLogItems>
      key={"filing.dateTransaction"}
      idAccessor={"filing.id"}
      records={records}
      columns={columns}
      {...(isSelectable && { selectable: true, selectedRecords, onSelectedRecordsChange: setSelectedRecords })}
      isRecordSelectable={(record) => {
        return isAllSelectable(record);
      }}
      sortStatus={sortStatus!}
      setSortStatus={handleSortChange}
      isLoading={isLoading}
      onRowClick={(data: RowData) => {
        setViewDetailsOpenDialog(ModalNames.View, { viewItems: data.record });
      }}
      allRecordsSelectionCheckboxProps={{
        disabled: !records?.some(isAllSelectable),
      }}
    />
  );
}
