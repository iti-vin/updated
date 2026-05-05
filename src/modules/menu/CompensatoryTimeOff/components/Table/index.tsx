/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Mantine Data Table Modules
import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { Panel } from "@shared/assets/types/Global";
import { useCTOStore } from "../../store";
import { DataTable } from "@shared/components";
import { CTOItems } from "../../models/response";
import { ModalNames } from "@shared/assets/enums/Modal";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useAuthGlobalStore } from "@shared/store/auth";
import { useCTOContext } from "../../context";

interface CTOI {
  columns: DataTableColumn<CTOItems>[];
  records: CTOItems[] | undefined;
  isLoading?: boolean;
  panel?: Panel;
  sortStatus?: DataTableSortStatus<CTOItems>;
  handleSortChange?: (status: DataTableSortStatus<CTOItems>) => void;
}

interface RowData {
  event: React.MouseEvent;
  index: number;
  record: CTOItems;
}

export default function index({ panel, columns, records, isLoading, sortStatus, handleSortChange }: CTOI) {
  const { selectedRecords, setSelectedRecords, setViewDetailsOpenDialog, setSingleItem, setViewTrigger } =
    useCTOStore();

  const { cutOffPeriod } = useCTOContext();

  const { jwt } = useAuthGlobalStore();

  const isSelectable = panel === "REVIEWAL" || panel === "APPROVAL" || (panel === "FILINGS" && jwt?.CanApprove);

  let eventGuid = 0;
  const createEventId = () => {
    return String(eventGuid++);
  };

  const isAllSelectable = (record: CTOItems) => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutOffPeriod[0]?.toString()!);
    const dateFiled = DateTimeUtils.isoToDateDefault(record.filing.dateFiled.dateFrom?.toString()!);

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
    <DataTable<CTOItems>
      key={createEventId()}
      idAccessor={"filing.id"}
      records={records}
      columns={columns}
      {...(isSelectable && {
        selectable: true,
        selectedRecords,
        onSelectedRecordsChange: setSelectedRecords,
      })}
      sortStatus={sortStatus!}
      setSortStatus={handleSortChange}
      isRecordSelectable={(record) => {
        return isAllSelectable(record);
      }}
      allRecordsSelectionCheckboxProps={{
        disabled: !records?.some(isAllSelectable),
      }}
      isLoading={isLoading}
      onRowClick={(data: RowData) => {
        setViewTrigger(true);
        setSingleItem(data.record);
        setViewDetailsOpenDialog(ModalNames.View, { viewItems: data.record });
      }}
    />
  );
}
