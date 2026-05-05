import { useState } from "react";

import { Modal } from "@shared/components";
import { useEmployeeList } from "@shared/api/lookups";
import { Employee } from "@shared/api/lookups/employee";
import ModalFooterButton from "@shared/ui/modals/footer";
import { SelectionMode } from "@shared/assets/enums/Modal";

import { useFetchingTime } from "./hooks/useFetchingTime";
import { useDebouncedValue } from "./hooks/useSearchDebounce";

import { useEmployeeListStore } from "../store/EmployeeListStore";
import { MaintenanceDataTable } from "./components/DataTable";
import { MaintenanceSearchFilter } from "./components/SearchFilter";
import { convertNegativeToZero } from "@shared/utils/sharedUtils";
import { useAuthGlobalStore } from "@shared/store/auth";
import LookUpPagination from "./components/LookUpPagination";
import { Stack } from "@mantine/core";

interface EmployeeListProps {
  opened: boolean;
  onClose: () => void;
  selectedRecords: Employee[];
  setSelectedRecords?: (value: Employee[]) => void;
  onSelectedRecordsChange?: (selectedRecords: Employee[]) => void;
  onSelect?: (selectedRecords: Employee[]) => void;
  selectionMode?: SelectionMode;
  hideSelected?: boolean;
  title?: string;
}

export default function EmployeeList({
  opened,
  onClose,
  selectedRecords,
  setSelectedRecords,
  onSelect,
  selectionMode = SelectionMode.Single,
  title = "Employee",
  hideSelected = false,
}: EmployeeListProps) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [searchValue, setSearchValue] = useState("");
  const [filterType, setFilterType] = useState("Name");
  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { approver, reviewer } = useEmployeeListStore();
  const { data, isFetching, refetch } = useEmployeeList(page, pageSize, filterType, debouncedSearch);

  const dataEmployee = hideSelected
    ? data?.items.filter((emp) => emp.id !== approver?.id && emp.id !== reviewer?.id)
    : data?.items;

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  const rndrButton = () => (
    <ModalFooterButton
      labelClose="Close"
      labelSubmit="Select"
      handleClose={onClose}
      handleSubmit={() => onSelect!(selectedRecords)}
    />
  );

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setPage(value);
  };

  const { jwt } = useAuthGlobalStore();

  return (
    <Modal size="lookup" opened={opened} onClose={onClose} header={`Select ${title}`} footer={rndrButton()}>
      <Stack className="w-full h-full overflow-hidden">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />
        <MaintenanceDataTable<Employee>
          key="date"
          rowClassName={(record) =>
            record.id === Number(jwt?.UserId) ? "opacity-50 pointer-events-none cursor-not-allowed" : ""
          }
          idAccessor="id"
          records={dataEmployee || []}
          columns={[
            { accessor: "code", title: "Code" },
            { accessor: "name", title: "Name", width: "auto", render: (row) => row.name },
            { accessor: "company.branch.name", title: "Branch" },
            { accessor: "company.department.name", title: "Department" },
          ]}
          fetching={isFetching}
          selectable
          onRowClick={({ record }) => {
            if (selectionMode! === SelectionMode.Single) {
              setSelectedRecords!([record]);
            } else {
              const isAlreadySelected = selectedRecords.some((r) => r.id === record.id);
              setSelectedRecords!(
                isAlreadySelected ? selectedRecords.filter((r) => r.id !== record.id) : [...selectedRecords, record]
              );
            }
          }}
          allRecordsSelectionCheckboxProps={{
            disabled: selectionMode! === SelectionMode.Single ? true : false,
          }}
          selectedRecords={selectedRecords}
          onSelectedRecordsChange={(records) => {
            if (selectionMode! === SelectionMode.Single) {
              if (records[0]?.code! === selectedRecords[0]?.code!) {
                const lastSelected = records[records.length - 1];
                setSelectedRecords!(lastSelected ? [lastSelected] : []);
              } else return null;
            } else {
              setSelectedRecords!(records);
            }
          }}
        />

        <LookUpPagination
          recordsLength={data?.total ?? 0}
          pageSize={dataEmployee?.length ?? 0}
          time={String(elapsed.toFixed(2))}
          currentPage={page}
          pageCount={Math.ceil(data?.total! / data?.pageSize!)}
          startNumber={convertNegativeToZero(dataEmployee?.length! >= 1 ? (data?.page! - 1) * data?.pageSize! + 1 : 0)}
          lastNumber={Math.min(page * data?.pageSize!, data?.total!)}
          onPageSizeChange={handlePageSizeChange}
          onPageNumberChange={handlePageChange}
        />
      </Stack>
    </Modal>
  );
}
