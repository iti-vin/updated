import { ModalProps, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MaintenanceSearchFilter } from "./components/SearchFilter";
import { useEffect, useState } from "react";
import { useDivisionLookUp } from "@shared/api/lookups";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { MaintenanceDataTable } from "./components/DataTable";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { DivisionItems } from "@shared/api/lookups/division";
import LookUpPagination from "./components/LookUpPagination";
import { pageConfig } from "shared/assets/data/pagination-config.json";
import { SelectionMode } from "@shared/assets/enums/Modal";

export interface Props extends ModalProps {
  selectedDivisions?: DivisionItems[];
  setSelectedDivisions?: (value: DivisionItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: DivisionItems[]) => void;
  onSelectRecords?: (selectedRecords: DivisionItems[]) => void;
  selectionMode?: SelectionMode;
}

export default function DivisionListModal({ selectionMode = SelectionMode.Single, ...props }: Props) {
  const [tempSelectedDivision, setTempSelectedDivision] = useState<DivisionItems[]>(props.selectedDivisions ?? []);

  const [filterType, setFilterType] = useState(pageConfig.filterType);
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(pageConfig.page);
  const [pageSize, setPageSize] = useState(pageConfig.pageSize);

  const debouncedSearch = useDebouncedValue(searchValue, pageConfig.debounce);

  const { data, isFetching, refetch } = useDivisionLookUp(page, pageSize, filterType, debouncedSearch);

  useEffect(() => {
    setPage(pageConfig.page);
    setPageSize(pageConfig.pageSize);
  }, [debouncedSearch]);

  useEffect(() => {
    if (props.opened) {
      setTempSelectedDivision(props.selectedDivisions ?? []);
    }
  }, [props.opened, props.selectedDivisions]);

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
      handleSubmit={() => {
        props.setSelectedDivisions?.(tempSelectedDivision);
        props.onSelectRecords?.(tempSelectedDivision);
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
    <Modal size="lookup" opened={props.opened} header="Select Division" onClose={props.onClose} footer={rndrButton()}>
      <Stack className="w-full h-[60vh]">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />

        <MaintenanceDataTable<DivisionItems>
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
              setTempSelectedDivision([record]);
            } else {
              const isAlreadySelected = tempSelectedDivision.some((r) => r.id === record.id);
              setTempSelectedDivision(
                isAlreadySelected
                  ? tempSelectedDivision.filter((r) => r.id !== record.id)
                  : [...tempSelectedDivision, record]
              );
            }
          }}
          allRecordsSelectionCheckboxProps={{ disabled: true }}
          selectedRecords={tempSelectedDivision}
          onSelectedRecordsChange={(records) => {
            if (selectionMode === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              setTempSelectedDivision(lastSelected ? [lastSelected] : []);
            } else {
              setTempSelectedDivision(records);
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
