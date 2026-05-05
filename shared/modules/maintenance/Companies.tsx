import { Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useState } from "react";
import { useCompanyList } from "@shared/api/lookups";
import { CompanyItems } from "@shared/api/lookups/companyList";
import { toTitleCase } from "@shared/utils/sharedUtils";

import { MaintenanceSearchFilter } from "./components/SearchFilter";
import { MaintenanceDataTable } from "./components/DataTable";

import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import MaintenancePagination from "./components/Pagination";

export interface CompanyList {
  opened: boolean;
  onClose: () => void;
  selectedCompanies?: CompanyItems[];
  setSelectedCompanies?: (value: CompanyItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: CompanyItems[]) => void;
  onSelect?: (selectedRecords: CompanyItems[]) => void;
}

export default function CompanyList({ ...props }: CompanyList) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");

  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { data, isFetching, refetch } = useCompanyList(page, pageSize, filterType, debouncedSearch);

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setPageSize(15);
    setPage(value);
  };

  const rndrButton = () => (
    <ModalFooterButton
      labelClose="Close"
      labelSubmit="Select"
      handleClose={props.onClose}
      handleSubmit={() => props.onSelect!(props.selectedCompanies!)}
      disabled={props.selectedCompanies!.length === 0}
    />
  );

  return (
    <Modal size="md" opened={props.opened} header="Select Company" onClose={props.onClose} footer={rndrButton()}>
      <Stack className="w-full h-full">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />

        <MaintenanceDataTable<CompanyItems>
          records={data?.items}
          isLoading={isFetching}
          columns={[
            { accessor: "code.generalCode", title: "Code" },
            {
              accessor: "name.businessName",
              title: "Name",
              width: "250px",
              render: (row) => toTitleCase(row.name.businessName),
            },
            { accessor: "address.fullAddress", title: "Address" },
            { accessor: "isActive", title: "Active", render: (row) => (row.isActive ? "Yes" : "No") },
          ]}
          idAccessor="id"
          key="date"
          onRowClick={({ record }) => {
            // if (selectionMode! === SelectionMode.Single) {
            props.setSelectedCompanies!([record]);
            // } else {
            //   const isAlreadySelected = props.selectedCompanies.some((r) => r.id === record.id);
            //   props.setSelectedCompanies!(
            //     isAlreadySelected ? props.selectedCompanies.filter((r) => r.id !== record.id) : [...props.selectedCompanies, record]
            //   );
            // }
          }}
          allRecordsSelectionCheckboxProps={{ disabled: true }}
          selectedRecords={props.selectedCompanies}
          onSelectedRecordsChange={(records) => {
            // if (selectionMode! === SelectionMode.Single) {
            const lastSelected = records[records.length - 1];
            props.setSelectedCompanies!(lastSelected ? [lastSelected] : []);
            // } else {
            //   props.setSelectedCompanies!(records);
            // }
          }}
        />

        <MaintenancePagination
          pageNumber={page}
          pageSize={data?.items.length ?? 0}
          totalRecords={Math.ceil((data?.total ?? 0) / (data?.pageSize ?? 0))}
          recordsLength={data?.total ?? 0}
          executionTime={elapsed}
          onPageSizeChange={handlePageSizeChange}
          onPageNumberChange={handlePageChange}
        />
      </Stack>
    </Modal>
  );
}
