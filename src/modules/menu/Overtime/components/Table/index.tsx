/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Mantine Data Table Modules
import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { OvertimeItems } from "../../models/response";
import { Panel, PanelNavList } from "@shared/assets/types/Global";
import { useOvertimeStore } from "../../store";
import { DataTable } from "@shared/components";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useAuthGlobalStore } from "@shared/store/auth";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOvertimeContext } from "../../context";

interface OvertimeI {
  columns: DataTableColumn<OvertimeItems>[];
  records: OvertimeItems[] | undefined;
  isLoading?: boolean;
  panel?: Panel;
  sortStatus?: DataTableSortStatus<OvertimeItems>;
  handleSortChange?: (status: DataTableSortStatus<OvertimeItems>) => void;
}

interface RowData {
  event: React.MouseEvent;
  index: number;
  record: OvertimeItems;
}

export default function index({ columns, records, isLoading, panel, sortStatus, handleSortChange }: OvertimeI) {
  const {
    selectedRecords,
    viewItems,
    viewDetailsActiveTab,
    setSelectedRecords,
    setViewDetailsOpenDialog,
    setSingleItem,
  } = useOvertimeStore();
  const { cutOffPeriod } = useOvertimeContext();
  const { jwt } = useAuthGlobalStore();

  const isSelectable =
    panel === PanelNavList.Reviewal ||
    panel === PanelNavList.Approval ||
    (panel === PanelNavList.Filings && jwt?.CanApprove);

  const isAllSelectable = (record: OvertimeItems) => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutOffPeriod[0]?.toString()!);
    const cutOffEnd = DateTimeUtils.isoToDateDefault(cutOffPeriod[1]?.toString()!);
    const dateFiled = DateTimeUtils.isoToDateDefault(record.filing.dateFiled?.toString()!);

    const isReviewalSelected =
      panel === PanelNavList.Reviewal &&
      ["Filed"].includes(record?.filing?.filingStatus?.name) &&
      dateFiled >= cutOffStart &&
      dateFiled <= cutOffEnd;
    const isApprovalSelected =
      panel === PanelNavList.Approval &&
      ["Filed", "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
      dateFiled >= cutOffStart &&
      dateFiled <= cutOffEnd;
    const isFilingsSelected =
      panel === PanelNavList.Filings &&
      ["Filed", "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
      dateFiled >= cutOffStart &&
      dateFiled <= cutOffEnd;

    return isReviewalSelected || isApprovalSelected || isFilingsSelected;
  };

  return (
    <DataTable<OvertimeItems>
      key="filing.filingStatus.name"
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
      isLoading={isLoading}
      isRecordSelectable={(record) => {
        return isAllSelectable(record);
      }}
      allRecordsSelectionCheckboxProps={{ disabled: !records?.some(isAllSelectable) }}
      onRowClick={(data: RowData) => {
        setSingleItem(data.record);
        setViewDetailsOpenDialog(ModalNames.View, {
          viewItems: data.record,
          tab: viewItems.filing.id === data.record.filing.id ? viewDetailsActiveTab : TabNames.Overview,
        });
      }}
    />
  );
}
