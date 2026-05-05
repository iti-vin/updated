import { Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MaintenanceSearchFilter } from "./components/SearchFilter";
import { useEffect, useState } from "react";
import { useBranchLookUp } from "@shared/api/lookups";
import { BranchItems } from "@shared/api/lookups/branch";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { MaintenanceDataTable } from "./components/DataTable";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { SelectionMode } from "@shared/assets/enums/Modal";
import LookUpPagination from "./components/LookUpPagination";
import { pageConfig } from "shared/assets/data/pagination-config.json";

export interface BranchList {
  opened: boolean;
  onClose: () => void;
  selectedBranches?: BranchItems[];
  setSelectedBranches?: (value: BranchItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: BranchItems[]) => void;
  onSelect?: (selectedRecords: BranchItems[]) => void;
  selectionMode?: "single" | "multiple";
}

export function BranchListModal({ selectionMode = SelectionMode.Single, ...props }: BranchList) {
  const [page, setPage] = useState(pageConfig.page);
  const [pageSize, setPageSize] = useState(pageConfig.pageSize);
  const [searchValue, setSearchValue] = useState("");
  const [filterType, setFilterType] = useState(pageConfig.filterType);
  const debouncedSearch = useDebouncedValue(searchValue, pageConfig.debounce);

  useEffect(() => {
    setPage(1);
    setPageSize(15);
  }, [debouncedSearch]);

  const { data, isFetching, refetch } = useBranchLookUp(page, pageSize, filterType, debouncedSearch);

  const [tempSelectedBranches, setTempSelectedBranches] = useState<BranchItems[]>(props.selectedBranches ?? []);

  useEffect(() => {
    if (props.opened) {
      setTempSelectedBranches(props.selectedBranches ?? []);
    }
  }, [props.opened, props.selectedBranches]);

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
        props.setSelectedBranches?.(tempSelectedBranches);
        props.onSelect?.(tempSelectedBranches);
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
    <Modal size="lookup" opened={props.opened} header="Select Branch" onClose={props.onClose} footer={rndrButton()}>
      <Stack className="w-full h-[60vh]">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />

        <MaintenanceDataTable<BranchItems>
          selectable
          records={data?.items}
          isLoading={isFetching}
          columns={[
            { accessor: "code", title: "Code" },
            { accessor: "name", title: "Name", width: "250px", render: (row) => toTitleCase(row.name) },
            { accessor: "location.name", title: "Location" },
          ]}
          idAccessor="id"
          key="date"
          onRowClick={({ record }) => {
            if (selectionMode === SelectionMode.Single) {
              setTempSelectedBranches([record]);
            } else {
              const isAlreadySelected = tempSelectedBranches.some((r) => r.id === record.id);
              setTempSelectedBranches(
                isAlreadySelected
                  ? tempSelectedBranches.filter((r) => r.id !== record.id)
                  : [...tempSelectedBranches, record]
              );
            }
          }}
          allRecordsSelectionCheckboxProps={{
            disabled: selectionMode! === SelectionMode.Single ? true : false,
          }}
          selectedRecords={tempSelectedBranches}
          onSelectedRecordsChange={(records) => {
            if (selectionMode === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              setTempSelectedBranches(lastSelected ? [lastSelected] : []);
            } else {
              setTempSelectedBranches(records);
            }
          }}
        />

        <LookUpPagination
          recordsLength={data?.total ?? 0}
          pageSize={data?.items.length!}
          time={String(elapsed.toFixed(2))}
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
