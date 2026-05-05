/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Mantine Data Table Modules
import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { OffsetItems } from "../../models/response";
import { Panel, PanelNavList } from "@shared/assets/types/Global";
import { useOffsetStore } from "../../store";
import { DataTable } from "@shared/components";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useAuthGlobalStore } from "@shared/store/auth";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOffsetContext } from "../../context";
import { TabNames } from "@shared/assets/enums/Modal";

interface OffsetI {
  columns: DataTableColumn<OffsetItems>[];
  records: OffsetItems[] | undefined;
  isLoading?: boolean;
  panel?: Panel;
  sortStatus?: DataTableSortStatus<OffsetItems>;
  handleSortChange?: (status: DataTableSortStatus<OffsetItems>) => void;
}

interface RowData {
  event: React.MouseEvent;
  index: number;
  record: OffsetItems;
}

export default function index({ columns, records, isLoading, panel, sortStatus, handleSortChange }: OffsetI) {
  const {
    selectedRecords,
    viewItems,
    viewDetailsActiveTab,
    setSelectedRecords,
    setViewDetailsOpenDialog,
    setSingleItem,
  } = useOffsetStore();
  const { cutOffPeriod } = useOffsetContext();
  const { jwt } = useAuthGlobalStore();

  const isSelectable =
    panel === PanelNavList.Reviewal ||
    panel === PanelNavList.Approval ||
    (panel === PanelNavList.Filings && jwt?.CanApprove);

  const isAllSelectable = (record: OffsetItems) => {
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
    <DataTable<OffsetItems>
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
