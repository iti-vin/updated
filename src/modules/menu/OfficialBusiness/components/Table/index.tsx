/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { OfficialBusinessItems } from "../../models/response";
import { Panel } from "@shared/assets/types/Global";
import { useOfficialBusinessStore } from "../../store";
import { DataTable } from "@shared/components";
import { useAuthGlobalStore } from "@shared/store/auth";
import { ModalNames } from "@shared/assets/enums/Modal";
import { MouseEvent } from "react";
import { useCurrentCutoff } from "@shared/api/lookups";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ApplicationTab, FilingStatus } from "@shared/assets/enums/Application";

interface Props {
  columns: DataTableColumn<OfficialBusinessItems>[];
  records: OfficialBusinessItems[] | undefined;
  isLoading?: boolean;
  panel?: Panel;
  sortStatus?: DataTableSortStatus<OfficialBusinessItems>;
  handleSortChange?: (status: DataTableSortStatus<OfficialBusinessItems>) => void;
}

interface RowData {
  event: MouseEvent;
  index: number;
  record: OfficialBusinessItems;
}

export default function index({ columns, records, isLoading, panel, sortStatus, handleSortChange }: Props) {
  const { selectedRecords, setSelectedRecords, setViewDetailsOpenDialog, setSingleItem } = useOfficialBusinessStore();
  const { jwt } = useAuthGlobalStore();

  const { data } = useCurrentCutoff();

  const isSelectable =
    panel === ApplicationTab.Reviewal ||
    panel === ApplicationTab.Approval ||
    (panel === ApplicationTab.Filings && jwt?.CanApprove);

  const isAllSelectable = (record: OfficialBusinessItems) => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(data?.dateRange.dateFrom!);
    const dateFiledEnd = DateTimeUtils.isoToDateDefault(record.filing.dateRange.dateTo!);

    const isReviewalSelected =
      panel === ApplicationTab.Reviewal &&
      record?.filing?.filingStatus?.name === FilingStatus.Filed &&
      dateFiledEnd >= cutOffStart;
    const isApprovalSelected =
      panel === ApplicationTab.Approval &&
      [FilingStatus.Filed, "Reviewed"].includes(record?.filing?.filingStatus?.name!) &&
      dateFiledEnd >= cutOffStart;
    const isFilingsSelected =
      panel === ApplicationTab.Filings &&
      [FilingStatus.Filed, "Reviewed"].includes(record?.filing?.filingStatus?.name) &&
      dateFiledEnd >= cutOffStart;

    return isReviewalSelected || isApprovalSelected || isFilingsSelected;
  };

  return (
    <DataTable<OfficialBusinessItems>
      key="filing.filingStatus.name"
      idAccessor="filing.id"
      records={records}
      columns={columns}
      {...(isSelectable && { selectable: true, selectedRecords, onSelectedRecordsChange: setSelectedRecords })}
      isRecordSelectable={(record) => {
        return isAllSelectable(record);
      }}
      allRecordsSelectionCheckboxProps={{ disabled: !records?.some(isAllSelectable) }}
      sortStatus={sortStatus!}
      setSortStatus={handleSortChange}
      isLoading={isLoading}
      onRowClick={(data: RowData) => {
        setSingleItem(data.record);
        setViewDetailsOpenDialog(ModalNames.View, { viewItems: data.record });
      }}
    />
  );
}
