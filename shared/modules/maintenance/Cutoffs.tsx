import { Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import {MaintenanceSearchFilter} from "./components/SearchFilter";
import { useState } from "react";
import { useCutoffPeriodList } from "@shared/api/lookups";
import { toTitleCase } from "@shared/utils/sharedUtils";

import {MaintenanceDataTable} from "./components/DataTable";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { CutoffPeriodItems } from "@shared/api/lookups/cutoffPeriodList";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export interface CutOffList {
  opened: boolean;
  onClose: () => void;
  selectedCutOffs?: any[];
  setSelectedCutOffs?: (value: any[]) => void;
  onSelectedRecordsChange?: (selectedRecords: any[]) => void;
  onSelect?: (selectedRecords: any[]) => void;
}

export default function CutOffList({ ...props }: CutOffList) {
  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { data, isFetching, refetch } = useCutoffPeriodList(page, filterType, debouncedSearch);

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  const rndrButton = () => (
    <ModalFooterButton
      labelClose="Close"
      labelSubmit="Select"
      handleClose={props.onClose}
      handleSubmit={() => props.onSelect!(props.selectedCutOffs!)}
      disabled={props.selectedCutOffs!.length === 0}
    />
  );

  return (
    <Modal size="md" opened={props.opened} header="Select Cutoff" onClose={props.onClose} footer={rndrButton()}>
      <Stack className="w-full h-full">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />

        <MaintenanceDataTable<CutoffPeriodItems>
          records={data?.items}
          isLoading={isFetching}
          columns={[
            { accessor: "code", title: "Code", width: "250px" },
            { accessor: "name", title: "Name", width: "250px", render: (row) => toTitleCase(row.name) },
            { accessor: "paymentFrequency.name", title: "Payment Frequency" },
            {
              accessor: "dateFrom",
              title: "Cut Off Period",
              render: (row) => {
                return DateTimeUtils.toDateRangeHalftMonthWord(row.dateRange?.dateFrom!, row.dateRange?.dateTo!);
              },
            },
            {
              accessor: "datePayoutSchedule",
              title: "Payout Date",
              render: (row) => DateTimeUtils.dateDefaultToHalfMonthWord(row.datePayoutSchedule!),
            },
            { accessor: "isActive", title: "Active", render: (row) => (row.isActive ? "Yes" : "No") },
          ]}
          idAccessor="id"
          key="date"
          onRowClick={({ record }) => {
            // if (selectionMode! === SelectionMode.Single) {
            props.setSelectedCutOffs!([record]);
            // } else {
            //   const isAlreadySelected = props.selectedCutOffs.some((r) => r.id === record.id);
            //   props.setSelectedCutOffs!(
            //     isAlreadySelected ? props.selectedCutOffs.filter((r) => r.id !== record.id) : [...props.selectedCutOffs, record]
            //   );
            // }
          }}
          allRecordsSelectionCheckboxProps={{ disabled: true }}
          selectedRecords={props.selectedCutOffs}
          onSelectedRecordsChange={(records) => {
            // if (selectionMode! === SelectionMode.Single) {
            const lastSelected = records[records.length - 1];
            props.setSelectedCutOffs!(lastSelected ? [lastSelected] : []);
            // } else {
            //   props.setSelectedCutOffs!(records);
            // }
          }}
          page={page}
          onPageChange={setPage}
          totalRecords={data?.total!}
          recordsPerPage={data?.pageSize!}
          paginationText={({ totalRecords }) => `${totalRecords} items found in (${elapsed.toFixed(1)}) seconds`}
        />
      </Stack>
    </Modal>
  );
}
