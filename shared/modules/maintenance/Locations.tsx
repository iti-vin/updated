import { useState } from "react";
import { Flex, Stack, Text } from "@mantine/core";
import { Button, DataTable, Modal, TextInput, Select } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useLocationOptions } from "@shared/api/lookups";
import { LocationItems, LocationValues } from "@shared/api/lookups/location";
import { useFetchingTime } from "./hooks/useFetchingTime";
import { useDebouncedValue } from "./hooks/useSearchDebounce";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import MaintenancePagination from "./components/Pagination";

interface LocationsProps {
  opened: boolean;
  onClose: () => void;
  selectedLocations: LocationItems[];
  setSelectedLocations: (selected: LocationItems[]) => void;
  onSelect?: (selected: LocationItems[]) => void;
}

export default function LocationList({ ...props }: LocationsProps) {
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");

  const [pageSize, setPageSize] = useState(15);

  const debouncedSearch = useDebouncedValue(searchValue, 300);
  const { data, isFetching, refetch } = useLocationOptions(page, pageSize, filterType, debouncedSearch);

  const [loading, setLoading] = useState(false);

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setPage(value);
  };

  const handleClick = () => {
    setLoading(true);
    refetch();

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  const closeModal = () => {
    props.setSelectedLocations!([LocationValues]);
    setSearchValue("");
    setPage(1);
    props.onClose();
  };

  const rndrFooter = () => {
    return (
      <ModalFooterButton
        labelClose="Close"
        labelSubmit="Select"
        handleClose={closeModal}
        handleSubmit={() => {
          props.onSelect!(props.selectedLocations!);
          props.onClose();
        }}
      />
    );
  };

  return (
    <Modal size="lookup" opened={props.opened} onClose={closeModal} header="Select Location" footer={rndrFooter()}>
      <Stack className="w-full h-full">
        <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10} className="h-11">
          <Flex
            align="center"
            px="md"
            gap="xs"
            className="border rounded-md h-full"
            style={{ borderColor: "var(--gray)" }}>
            <Text className="w-auto whitespace-nowrap text-[var(--dark-gray)] font-normal text-sm">Search By:</Text>

            <Select
              variant="outline"
              size="sm"
              radius={8}
              allowDeselect={false}
              value={filterType}
              onChange={(val) => {
                if (!val) return;
                setFilterType(val);
              }}
              data={["Code", "Name"]}
              styles={{
                input: { fontWeight: 400, border: "none", color: "#6d6d6d" },
                dropdown: { color: "#6d6d6d" },
              }}
            />
          </Flex>

          <Stack
            className="border-[var(--gray)] flex flex-row items-center justify-between pl-4 w-[50%] h-full"
            style={{ border: "1px solid var(--gray)", borderRadius: 7 }}>
            <IconSearch color="var(--dark-gray)" size={22} />
            <TextInput
              variant="outline"
              placeholder="Search"
              size="md"
              value={searchValue}
              onChange={(e) => setSearchValue(e.currentTarget.value)}
              onBlur={(e) => setSearchValue(e.currentTarget.value.trim())}
              radius={8}
              styles={{
                input: {
                  border: "none",
                  fontWeight: 500,
                  height: "fit",
                },
              }}
            />
          </Stack>

          <Button
            variant="outlineGray"
            className="h-full min-w-[110px]"
            onClick={handleClick}
            leftSection={
              <IconRefresh
                color="var(--dark-gray)"
                className={` ${loading ? "animate-spin" : ""}`}
                style={{ animationDuration: "1s" }}
              />
            }>
            <Text fz={14}>Refresh</Text>
          </Button>
        </Flex>

        <DataTable<LocationItems>
          records={data?.items || []}
          columns={[
            { accessor: "code", title: "Location Code" },
            { accessor: "name", title: "Location Name" },
          ]}
          isLoading={isFetching}
          idAccessor="id"
          selectable
          onRowClick={({ record }) => props.setSelectedLocations([record])}
          selectedRecords={props.selectedLocations}
          allRecordsSelectionCheckboxProps={{
            disabled: true,
          }}
          onSelectedRecordsChange={(records) => {
            if (records[0]?.code! === props.selectedLocations[0]?.code!) {
              const lastSelected = records[records.length - 1];
              props.setSelectedLocations!(lastSelected ? [lastSelected] : []);
            } else return null;
          }}
          styles={{
            header: { color: "rgba(109, 109, 109, 0.6)", fontWeight: 500 },
            root: { color: "rgba(0, 0, 0, 0.6)" },
          }}
        />

        <MaintenancePagination
          pageNumber={page}
          pageSize={data?.items?.length ?? 0}
          totalRecords={Math.ceil((data?.total ?? 0) / (data?.pageSize ?? 0))}
          recordsLength={data?.total ?? 0}
          executionTime={Number(elapsed.toFixed(3))}
          onPageSizeChange={handlePageSizeChange}
          onPageNumberChange={handlePageChange}
        />
      </Stack>
    </Modal>
  );
}
