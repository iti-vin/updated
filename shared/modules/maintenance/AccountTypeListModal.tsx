import { ModalProps, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { MaintenanceSearchFilter } from "./components/SearchFilter";
import { useState } from "react";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { MaintenanceDataTable } from "./components/DataTable";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { AccountTypeItems } from "@shared/api/lookups/accountTypes";
import { useAccountTypeQuery } from "@shared/api/lookups";

export interface Props extends ModalProps {
  selectedItem?: AccountTypeItems[];
  setSelectedItem?: (value: AccountTypeItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: AccountTypeItems[]) => void;
  onSelectRecords?: (selectedRecords: AccountTypeItems[]) => void;
}

export default function AccountTypeListModal({ ...props }: Props) {
  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { data, isFetching, refetch } = useAccountTypeQuery(page, 15, filterType, debouncedSearch);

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
    <Modal size="md" opened={props.opened} header="Select Account Type" onClose={props.onClose} footer={rndrButton()}>
      <Stack className="w-full h-full">
        <MaintenanceSearchFilter
          refresh={refetch}
          filterType={filterType}
          searchValue={searchValue}
          setFilterType={setFilterType}
          setSearchValue={setSearchValue}
        />

        <MaintenanceDataTable<AccountTypeItems>
          selectable
          records={data?.items}
          isLoading={isFetching}
          columns={[
            { accessor: "code", title: "Code" },
            { accessor: "name", title: "Name", render: (row) => toTitleCase(row.name) },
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
