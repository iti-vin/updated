import { Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MaintenanceSearchFilter } from "./components/SearchFilter";
import { useEffect, useState } from "react";
import { usePositionGroupListQuery } from "@shared/api/lookups";
import { PositionGroupItems } from "@shared/api/lookups/positionGroup";
import { MaintenanceDataTable } from "./components/DataTable";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { SelectionMode } from "@shared/assets/enums/Modal";
import LookUpPagination from "./components/LookUpPagination";
import { pageConfig } from "shared/assets/data/pagination-config.json";

export interface Props {
  opened: boolean;
  onClose: () => void;
  selectedPositionLevel?: PositionGroupItems[];
  setSelectedPositionLevel?: (value: PositionGroupItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: PositionGroupItems[]) => void;
  onSelectRecords?: (selectedRecords: PositionGroupItems[]) => void;
  selectionMode?: SelectionMode;
}

export default function PositionLevelListModal({ selectionMode = SelectionMode.Single, ...props }: Props) {
  const [tempSelectedPositionLevel, setTempSelectedPositionLevel] = useState<PositionGroupItems[]>(
    props.selectedPositionLevel ?? []
  );

  const [page, setPage] = useState(pageConfig.page);
  const [pageSize, setPageSize] = useState(pageConfig.pageSize);
  const [searchValue, setSearchValue] = useState("");
  const [filterType, setFilterType] = useState(pageConfig.filterType);
  const debouncedSearch = useDebouncedValue(searchValue, pageConfig.debounce);
  const { data, isFetching, refetch } = usePositionGroupListQuery(page, pageSize, filterType, debouncedSearch);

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
      setTempSelectedPositionLevel(props.selectedPositionLevel ?? []);
    }
  }, [props.opened, props.selectedPositionLevel]);

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(pageConfig.page);
  };

  const handlePageChange = (value: number) => {
    setPageSize(pageConfig.pageSize);
    setPage(value);
  };

  const rndrButton = () => (
    <ModalFooterButton
      labelClose="Close"
      labelSubmit="Select"
      handleClose={props.onClose}
      handleSubmit={() => {
        props.setSelectedPositionLevel?.(tempSelectedPositionLevel);
        props.onSelectRecords?.(tempSelectedPositionLevel);
        props.onClose();
      }}
    />
  );

  return (
    <Modal
      size="lookup"
      opened={props.opened}
      header="Select Position Level"
      onClose={props.onClose}
      footer={rndrButton()}>
      <Stack className="w-full h-[60vh]">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />

        <MaintenanceDataTable<PositionGroupItems>
          selectable
          records={data?.items}
          isLoading={isFetching}
          columns={[
            { accessor: "name", title: "Name", width: "250px", render: (row) => toTitleCase(row.name) },

            { accessor: "code", title: "Code" },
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
              setTempSelectedPositionLevel([record]);
            } else {
              const isAlreadySelected = tempSelectedPositionLevel.some((r) => r.id === record.id);
              setTempSelectedPositionLevel(
                isAlreadySelected
                  ? tempSelectedPositionLevel.filter((r) => r.id !== record.id)
                  : [...tempSelectedPositionLevel, record]
              );
            }
          }}
          selectedRecords={tempSelectedPositionLevel}
          onSelectedRecordsChange={(records) => {
            if (selectionMode === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              setTempSelectedPositionLevel(lastSelected ? [lastSelected] : []);
            } else {
              setTempSelectedPositionLevel(records);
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
