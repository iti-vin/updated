import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { LeaveItems } from "../../models/response";
import useLeaveStore from "../../store/LeaveStore";
import { DataTable } from "@shared/components";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { Panel } from "@shared/assets/types/Global";
import { useAuthGlobalStore } from "@shared/store/auth";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useLeaveContext } from "../../context";

interface LeaveDataTableProps {
  panel?: Panel;
  isLoading?: boolean;
  records: LeaveItems[] | undefined;
  columns: DataTableColumn<LeaveItems>[];
  sortStatus?: DataTableSortStatus<LeaveItems>;
  handleSortChange?: (status: DataTableSortStatus<LeaveItems>) => void;
}

interface RowData {
  index: number;
  record: LeaveItems;
  event: React.MouseEvent;
}

export default function LeaveTable({ ...props }: LeaveDataTableProps) {
  const {
    selectedRecords,
    viewItems,
    viewDetailsActiveTab,
    setSelectedRecords,
    setSingleItem,
    setViewDetailsOpenDialog,
  } = useLeaveStore();
  const { cutOffPeriod } = useLeaveContext();

  const { jwt } = useAuthGlobalStore();

  const isSelectable =
    props.panel === "REVIEWAL" || props.panel === "APPROVAL" || (props.panel === "FILINGS" && jwt?.CanApprove);

  const isAllSelectable = (record: LeaveItems) => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutOffPeriod[0]?.toString()!);
    const dateFiled = DateTimeUtils.isoToDateDefault(record.filing.dateFiled.dateFrom?.toString()!);

    const isReviewalSelected =
      props.panel === "REVIEWAL" && ["Filed"].includes(record?.filing?.filingStatus?.name) && dateFiled >= cutOffStart;

    const isApprovalSelected =
      props.panel === "APPROVAL" &&
      ["Filed", "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
      dateFiled >= cutOffStart;

    const isFilingsSelected =
      props.panel === "FILINGS" &&
      ["Filed", "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
      dateFiled >= cutOffStart;

    return isReviewalSelected || isApprovalSelected || isFilingsSelected;
  };

  return (
    <DataTable<LeaveItems>
      idAccessor="filing.id"
      key="filing.filingStatus.name"
      records={props.records}
      columns={props.columns}
      isLoading={props.isLoading}
      sortStatus={props.sortStatus!}
      setSortStatus={props.handleSortChange}
      {...(isSelectable && { selectable: true, selectedRecords, onSelectedRecordsChange: setSelectedRecords })}
      isRecordSelectable={(record) => {
        const cutOffStart = DateTimeUtils.isoToDateDefault(cutOffPeriod[0]?.toString()!);
        const dateFiled = DateTimeUtils.isoToDateDefault(record.filing.dateFiled.dateFrom?.toString()!);
        const isReviewalSelected =
          props.panel === "REVIEWAL" &&
          ["Filed"].includes(record?.filing?.filingStatus?.name) &&
          dateFiled >= cutOffStart;
        const isApprovalSelected =
          props.panel === "APPROVAL" &&
          ["Filed", "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
          dateFiled >= cutOffStart;
        const isFilingsSelected =
          props.panel === "FILINGS" &&
          ["Filed", "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
          dateFiled >= cutOffStart;

        return isReviewalSelected || isApprovalSelected || isFilingsSelected;
      }}
      allRecordsSelectionCheckboxProps={{
        disabled: !props.records?.some(isAllSelectable),
      }}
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
