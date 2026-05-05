import { Stack } from "@mantine/core";
import { useCompanyList } from "@shared/api/lookups";
import { CompanyItems } from "@shared/api/lookups/companyList";
import { SelectionMode } from "@shared/assets/enums/Modal";
import { Modal } from "@shared/components";
import { useEffect, useState } from "react";
import { convertNegativeToZero } from "@shared/utils/sharedUtils";
import { pageConfig } from "shared/assets/data/pagination-config.json";
import { useDebouncedValue } from "./maintenance/hooks/useSearchDebounce";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MaintenanceSearchFilter } from "./maintenance/components/SearchFilter";
import { useFetchingTime } from "./maintenance/hooks/useFetchingTime";
import { MaintenanceDataTable } from "./maintenance/components/DataTable";
import LookUpPagination from "./maintenance/components/LookUpPagination";
interface Props {
  opened: boolean;
  onClose: () => void;
  selectedCompanyRecords: CompanyItems[];
  setSelectedCompanyRecords?: (value: CompanyItems[]) => void;
  onSelectedRecordsChange?: (onSelectedRecords: CompanyItems[]) => void;
  onSelect?: (onSelectedRecords: CompanyItems[]) => void;
  selectionMode?: SelectionMode;
}

export function CompanyListModal({
  selectedCompanyRecords,
  setSelectedCompanyRecords,
  onSelect,
  selectionMode = SelectionMode.Single,
  ...props
}: Props) {
  const [page, setPage] = useState(pageConfig.page);
  const [pageSize, setPageSize] = useState(pageConfig.pageSize);
  const [searchValue, setSearchValue] = useState("");
  const [filterType, setFilterType] = useState(pageConfig.filterType);
  const debouncedSearch = useDebouncedValue(searchValue, pageConfig.debounce);

  const { data, isFetching, refetch } = useCompanyList(page, pageSize, filterType, debouncedSearch);

  useEffect(() => {
    setPage(pageConfig.page);
    setPageSize(pageConfig.pageSize);
  }, [debouncedSearch]);

  const [tempSelectedCompany, setTempSelectedCompany] = useState<CompanyItems[]>(selectedCompanyRecords ?? []);

  useEffect(() => {
    if (props.opened) {
      setTempSelectedCompany(selectedCompanyRecords ?? []);
    }
  }, [props.opened, selectedCompanyRecords]);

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
        setSelectedCompanyRecords?.(tempSelectedCompany);
        props.onSelectedRecordsChange?.(tempSelectedCompany);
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
    <Modal header="Company List" size="lookup" opened={props.opened} onClose={props.onClose} footer={rndrButton()}>
      <Stack className="w-full h-[60vh]">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />
        <MaintenanceDataTable<CompanyItems>
          selectable
          records={data?.items}
          isLoading={isFetching}
          columns={[
            {
              accessor: "code",
              title: "Company Code",
              render: (item: CompanyItems) => item.code.generalCode,
            },
            {
              accessor: "name",
              title: "Company Name",
              render: (item: CompanyItems) => item.name.businessName,
            },
          ]}
          idAccessor="id"
          key="date"
          onRowClick={({ record }: { record: CompanyItems }) => {
            if (selectionMode === SelectionMode.Single) {
              setTempSelectedCompany([record]);
            } else {
              const isAlreadySelected = tempSelectedCompany.some((r) => r.id === record.id);
              setTempSelectedCompany(
                isAlreadySelected
                  ? tempSelectedCompany.filter((r) => r.id !== record.id)
                  : [...tempSelectedCompany, record]
              );
            }
          }}
          allRecordsSelectionCheckboxProps={{
            disabled: selectionMode! === SelectionMode.Single ? true : false,
          }}
          selectedRecords={tempSelectedCompany}
          onSelectedRecordsChange={(records: CompanyItems[]) => {
            if (selectionMode === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              setTempSelectedCompany(lastSelected ? [lastSelected] : []);
            } else {
              setTempSelectedCompany(records);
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
