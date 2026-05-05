import { ActionIcon, Box, Flex, Grid, Select, Stack, Text, TextInput, Tooltip } from "@mantine/core";
import { useLocationOptions } from "@shared/api/lookups";
import { Button, Modal } from "@shared/components";
import { IconCaretDownFilled, IconRefresh, IconSearch } from "@tabler/icons-react";
import { DataTable } from "mantine-datatable";
import { useEffect, useRef, useState } from "react";
import styles from "@shared/assets/styles/lookup.module.css";
import { LocationItems } from "@shared/api/lookups/location";
import { useGlobalStore } from "@shared/store";

interface LocationListProps {
  selectedLocation: LocationItems[];
  setSelectedLocation?: (value: LocationItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: LocationItems[]) => void;
  onSelect?: (selectedRecords: LocationItems[]) => void;
}

export default function LocationListModal({ selectedLocation, setSelectedLocation, onSelect }: LocationListProps) {
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState("Code");
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [elapsed, setElapsed] = useState<number>(0);
  const startTimeRef = useRef<number>(0);
  const { openLocation, setOpenLocation } = useGlobalStore();

  const { data, isLoading, refetch } = useLocationOptions(page, 15, filterType, debouncedSearch);

  useEffect(() => {
    startTimeRef.current = performance.now();
    refetch();
  }, [page, filterType, debouncedSearch, refetch]);

  useEffect(() => {
    if (!isLoading && data) {
      const end = performance.now();
      setElapsed((end - startTimeRef.current) / 1000);
    }
  }, [isLoading, data]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchValue);
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchValue]);

  return (
    <Modal
      opened={openLocation}
      onClose={() => setOpenLocation(false)}
      header="Select Location"
      size="md"
      footer={
        <Flex className="gap-4">
          <Button onClick={() => setOpenLocation(false)} variant="outlineBlue">
            CLOSE
          </Button>
          <Button
            onClick={() => {
              onSelect?.(selectedLocation);

              setOpenLocation(false);
            }}
            // disabled={selectedLocation}
            variant="gradient">
            SELECT
          </Button>
        </Flex>
      }>
      <Stack>
        <Grid gutter={8}>
          <Grid.Col span={5}>
            <Box className={styles.selectWrapper}>
              <Text className="min-w-fit text-[#969696] text-sm mt-1 ">Search By:</Text>
              <Select
                classNames={{ input: styles.selectInput }}
                variant="outline"
                size="md"
                value={filterType}
                rightSection={<IconCaretDownFilled color="#6d6d6d" size={18} />}
                onChange={(val) => setFilterType(val!)}
                data={["Code", "Name"]}
              />
            </Box>
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              placeholder="Search..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.currentTarget.value)}
              leftSection={<IconSearch />}
              classNames={{
                input: styles.textInput,
                section: "p-2 ",
              }}
            />
          </Grid.Col>
          <Grid.Col span={1}>
            <Tooltip label="Refresh">
              <Box className={styles.refreshBtn}>
                <ActionIcon variant="transparent" color="#A8A8A8">
                  <IconRefresh color="#969696" className="h-12 w-12" />
                </ActionIcon>
              </Box>
            </Tooltip>
          </Grid.Col>
        </Grid>

        <DataTable<LocationItems>
          idAccessor="id"
          columns={[
            { accessor: "code", title: "Location Code" },
            { accessor: "name", title: "Location Name" },
          ]}
          height={300}
          fetching={isLoading}
          onRowClick={({ record }) => setSelectedLocation!([record])}
          classNames={{
            header: "bg-[#EEEEEE] text-[#6d6d6d]",
            table: "border-[1px]",
            root: "border-[2px] rounded-md",
            pagination: "text-[#6d6d6d]",
          }}
          records={data?.items}
          selectedRecords={selectedLocation}
          onSelectedRecordsChange={(records) => {
            const lastSelected = records[records.length - 1];
            setSelectedLocation!(lastSelected ? [lastSelected] : []);
          }}
          scrollAreaProps={{ style: { maxHeight: 500, overflowY: "auto" } }}
          striped={true}
          highlightOnHover={true}
          withTableBorder={true}
          className="select-none"
          page={page}
          onPageChange={setPage}
          totalRecords={data?.total!}
          recordsPerPage={data?.pageSize!}
          paginationText={({ totalRecords }) => `${totalRecords} items found in (${elapsed.toFixed(1)}) seconds`}
        />
      </Stack>
    </Modal>
  );
}
