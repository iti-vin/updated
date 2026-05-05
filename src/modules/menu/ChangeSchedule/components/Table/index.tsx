/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { FilingStatus, Panel, PanelNavList } from "@shared/assets/types/Global";
import { CosItems } from "../../models/response";
import { useChangeOfScheduleStore } from "../../store";
import { DataTable } from "@shared/components";
import { MouseEvent } from "react";
import { useAuthGlobalStore } from "@shared/store/auth";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";

interface Props {
  columns: DataTableColumn<CosItems>[];
  records: CosItems[] | undefined;
  isLoading?: boolean;
  panel?: Panel;
  sortStatus?: DataTableSortStatus<CosItems>;
  handleSortChange?: (status: DataTableSortStatus<CosItems>) => void;
}

interface RowData {
  event: MouseEvent;
  index: number;
  record: CosItems;
}

export default function Table({ columns, records, isLoading, panel, sortStatus, handleSortChange }: Props) {
  const { jwt } = useAuthGlobalStore();
  const { selectedRecords, setViewDetailsOpenDialog, setSelectedRecords } = useChangeOfScheduleStore();

  const isSelectable =
    panel === PanelNavList.Reviewal ||
    panel === PanelNavList.Approval ||
    (panel === PanelNavList.Filings && jwt?.CanApprove);

  const { initialCutOff } = useGlobalStore();

  return (
    <DataTable<CosItems>
      key="filing.id"
      idAccessor="filing.id"
      records={records}
      columns={columns}
      {...(isSelectable && {
        selectable: true,
        selectedRecords,
        onSelectedRecordsChange: setSelectedRecords,
      })}
      isRecordSelectable={(record) => {
        const dateFormat = DateTimeUtils.isoToDateDefault;
        const cutOffStart = dateFormat(initialCutOff[0]?.toString()!);
        const dateFiled = dateFormat(record.filing.dateFiled.dateFrom?.toString()!);

        const isReviewalSelected =
          panel === PanelNavList.Reviewal &&
          ([FilingStatus.Filed] as string[]).includes(record?.filing?.filingStatus?.name) &&
          dateFiled >= cutOffStart;

        const isApprovalSelected =
          panel === PanelNavList.Approval &&
          ([FilingStatus.Filed, FilingStatus.Reviewed] as string[]).includes(record?.filing?.filingStatus?.name) &&
          dateFiled >= cutOffStart;

        const isFilingsSelected =
          panel === PanelNavList.Filings &&
          ([FilingStatus.Filed, FilingStatus.Reviewed] as string[]).includes(record?.filing?.filingStatus?.name) &&
          dateFiled >= cutOffStart;

        return isReviewalSelected || isApprovalSelected || isFilingsSelected;
      }}
      sortStatus={sortStatus!}
      setSortStatus={handleSortChange}
      isLoading={isLoading}
      onRowClick={(data: RowData) => {
        setViewDetailsOpenDialog(ModalNames.View, { viewItems: data.record });
      }}
    />
  );
}
