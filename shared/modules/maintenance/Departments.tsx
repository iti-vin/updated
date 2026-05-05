import { ModalProps, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import { useDepartmentLookUp } from "@shared/api/lookups";
import { Department } from "@shared/api/lookups/department";
import { useEffect, useState } from "react";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { MaintenanceDataTable } from "./components/DataTable";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { SelectionMode } from "@shared/assets/enums/Modal";
import LookUpPagination from "./components/LookUpPagination";
import { pageConfig } from "shared/assets/data/pagination-config.json";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MaintenanceSearchFilter } from "./components/SearchFilter";

export interface Props extends ModalProps {
  selectedDepartments?: Department[];
  setSelectedDepartments?: (value: Department[]) => void;
  onSelectedRecordsChange?: (selectedRecords: Department[]) => void;
  onSelectRecords?: (selectedRecords: Department[]) => void;
  selectionMode?: SelectionMode;
}

export default function DepartmentListModal({ selectionMode = SelectionMode.Single, ...props }: Props) {
  const [tempSelectedDepartment, setTempSelectedDepartment] = useState<Department[]>(props.selectedDepartments ?? []);

  const [page, setPage] = useState(pageConfig.page);
  const [pageSize, setPageSize] = useState(pageConfig.pageSize);
  const [searchValue, setSearchValue] = useState("");
  const [filterType, setFilterType] = useState(pageConfig.filterType);
  const debouncedSearch = useDebouncedValue(searchValue, pageConfig.debounce);

  const { data, isFetching, refetch } = useDepartmentLookUp(page, pageSize, filterType, debouncedSearch);

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  useEffect(() => {
    setPage(pageConfig.page);
    setPageSize(pageConfig.pageSize);
  }, [debouncedSearch]);

  useEffect(() => {
    if (props.opened) {
      setTempSelectedDepartment(props.selectedDepartments ?? []);
    }
  }, [props.opened, props.selectedDepartments]);

  const rndrButton = () => (
    <ModalFooterButton
      labelClose="Close"
      labelSubmit="Select"
      handleClose={props.onClose}
      handleSubmit={() => {
        props.setSelectedDepartments?.(tempSelectedDepartment);
        props.onSelectRecords?.(tempSelectedDepartment);
        props.onClose();
      }}
    />
  );

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(pageConfig.page);
  };

  const handlePageChange = (value: number) => {
    setPageSize(pageConfig.pageSize);
    setPage(value);
  };

  return (
    <Modal size="lookup" opened={props.opened} header="Select Department" onClose={props.onClose} footer={rndrButton()}>
      <Stack className="w-full h-[60vh]">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />

        <MaintenanceDataTable<Department>
          selectable
          records={data?.items}
          isLoading={isFetching}
          columns={[
            { accessor: "code", title: "Code" },
            { accessor: "name", title: "Name", width: "250px", render: (row) => toTitleCase(row.name) },
            {
              accessor: "description",
              title: "Description",
              render: (row) => (row.description ? toTitleCase(row.description) : ""),
            },
          ]}
          idAccessor="id"
          key="date"
          onRowClick={({ record }) => {
            if (selectionMode === SelectionMode.Single) {
              setTempSelectedDepartment([record]);
            } else {
              const isAlreadySelected = tempSelectedDepartment.some((r) => r.id === record.id);
              setTempSelectedDepartment(
                isAlreadySelected
                  ? tempSelectedDepartment.filter((r) => r.id !== record.id)
                  : [...tempSelectedDepartment, record]
              );
            }
          }}
          selectedRecords={tempSelectedDepartment}
          onSelectedRecordsChange={(records) => {
            if (selectionMode === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              setTempSelectedDepartment(lastSelected ? [lastSelected] : []);
            } else {
              setTempSelectedDepartment(records);
            }
          }}
        />

        <LookUpPagination
          recordsLength={data?.total ?? 0}
          pageSize={data?.items.length!}
          time={String(elapsed.toFixed(pageConfig.pageTimeDecimal))}
          currentPage={page}
          pageCount={Math.ceil(data?.total! / data?.pageSize!)}
          startNumber={convertNegativeToZero(data?.items?.length! >= 1 ? (data?.page! - 1) * data?.pageSize! + 1 : 0)}
          lastNumber={Math.min(page * data?.pageSize!, data?.total!)}
          onPageSizeChange={handlePageSizeChange}
          onPageNumberChange={handlePageChange}
        />
      </Stack>
    </Modal>
  );
}
