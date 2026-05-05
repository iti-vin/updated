import { ModalProps, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MaintenanceSearchFilter } from "./components/SearchFilter";
import { useEffect, useState } from "react";
import { useDesignationListQuery } from "@shared/api/lookups";
import { DesignationItems } from "@shared/api/lookups/designation";
import { MaintenanceDataTable } from "./components/DataTable";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { SelectionMode } from "@shared/assets/enums/Modal";
import LookUpPagination from "./components/LookUpPagination";
import { pageConfig } from "shared/assets/data/pagination-config.json";

export interface Props extends ModalProps {
  selectedDesignation?: DesignationItems[];
  setSelectedDesignation?: (value: DesignationItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: DesignationItems[]) => void;
  onSelectRecords?: (selectedRecords: DesignationItems[]) => void;
  selectionMode?: SelectionMode;
}

export default function DesignationListModal({ selectionMode = SelectionMode.Single, ...props }: Props) {
  const [tempSelectedDesignation, setTempSelectedDesignation] = useState<DesignationItems[]>(
    props.selectedDesignation ?? []
  );
  const [page, setPage] = useState(pageConfig.page);
  const [pageSize, setPageSize] = useState(pageConfig.pageSize);
  const [searchValue, setSearchValue] = useState("");
  const [filterType, setFilterType] = useState(pageConfig.filterType);
  const debouncedSearch = useDebouncedValue(searchValue, pageConfig.debounce);

  const { data, isFetching, refetch } = useDesignationListQuery(page, pageSize, filterType, debouncedSearch);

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
      setTempSelectedDesignation(props.selectedDesignation ?? []);
    }
  }, [props.opened, props.selectedDesignation]);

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
        props.setSelectedDesignation?.(tempSelectedDesignation);
        props.onSelectRecords?.(tempSelectedDesignation);
        props.onClose();
      }}
    />
  );

  return (
    <Modal
      size="lookup"
      opened={props.opened}
      header="Select Designation"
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

        <MaintenanceDataTable<DesignationItems>
          selectable
          records={data?.items}
          isLoading={isFetching}
          columns={[
            { accessor: "name", title: "Name", width: "250px", render: (row) => toTitleCase(row.name) },
            { accessor: "code", title: "Code" },

            {
              accessor: "description",
              title: "Description",
              width: "250px",
              render: (row) => (row.description ? toTitleCase(row.description) : ""),
            },
          ]}
          idAccessor="id"
          key="date"
          onRowClick={({ record }) => {
            if (selectionMode === SelectionMode.Single) {
              setTempSelectedDesignation([record]);
            } else {
              const isAlreadySelected = tempSelectedDesignation.some((r) => r.id === record.id);
              setTempSelectedDesignation(
                isAlreadySelected
                  ? tempSelectedDesignation.filter((r) => r.id !== record.id)
                  : [...tempSelectedDesignation, record]
              );
            }
          }}
          selectedRecords={tempSelectedDesignation}
          onSelectedRecordsChange={(records) => {
            if (selectionMode === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              setTempSelectedDesignation(lastSelected ? [lastSelected] : []);
            } else {
              setTempSelectedDesignation(records);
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
