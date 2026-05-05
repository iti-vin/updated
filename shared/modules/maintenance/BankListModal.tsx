import { ModalProps, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MaintenanceSearchFilter } from "./components/SearchFilter";
import { useState } from "react";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { MaintenanceDataTable } from "./components/DataTable";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { BankItems } from "@shared/api/lookups/banks";
import { useBankQuery } from "@shared/api/lookups";

export interface Props extends ModalProps {
  selectedItem?: BankItems[];
  setSelectedItem?: (value: BankItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: BankItems[]) => void;
  onSelectRecords?: (selectedRecords: BankItems[]) => void;
}

export default function BankListModal({ ...props }: Props) {
  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { data, isFetching, refetch } = useBankQuery(page, 15, filterType, debouncedSearch);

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
      handleSubmit={() => props.onSelectRecords!(props.selectedItem!)}
      disabled={props.selectedItem!.length === 0}
    />
  );

  return (
    <Modal size="md" opened={props.opened} header="Select Bank" onClose={props.onClose} footer={rndrButton()}>
      <Stack className="w-full h-full">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />

        <MaintenanceDataTable<BankItems>
          selectable
          records={data?.items}
          isLoading={isFetching}
          columns={[
            { accessor: "code", title: "Code" },
            { accessor: "name", title: "Name", render: (row) => toTitleCase(row.name) },
            { accessor: "description", title: "Description", render: (row) => toTitleCase(row?.description || "") },
          ]}
          idAccessor="id"
          key="date"
          onRowClick={({ record }) => {
            props.setSelectedItem!([record]);
          }}
          allRecordsSelectionCheckboxProps={{ disabled: true }}
          selectedRecords={props.selectedItem}
          onSelectedRecordsChange={(records) => {
            const lastSelected = records[records.length - 1];
            props.setSelectedItem!(lastSelected ? [lastSelected] : []);
          }}
          page={page}
          onPageChange={setPage}
          totalRecords={data?.total!}
          recordsPerPage={30}
          paginationText={({ totalRecords }) => `${totalRecords} items found in (${elapsed.toFixed(1)}) seconds`}
        />
      </Stack>
    </Modal>
  );
}
