import { ActionIcon, Box, Flex, Grid, Select, Stack, Text, TextInput, Tooltip } from "@mantine/core";
import { useReportFilterLookUp } from "@shared/api/lookups";
import { Button, Modal } from "@shared/components";
import { IconCaretDownFilled, IconRefresh, IconSearch } from "@tabler/icons-react";
import { DataTable } from "mantine-datatable";
import { useEffect, useRef, useState } from "react";
import styles from "@shared/assets/styles/lookup.module.css";
import { LookUpItems } from "@/modules/settings/13th Month Processing/assets/Values";
import { useThirteenMonthStore } from "@/modules/settings/13th Month Processing/store/store";

interface LookUpListProps {
  selectedData: LookUpItems;
  setSelectedData?: (value: LookUpItems) => void;
  onSelectedRecordsChange?: (selectedRecords: LookUpItems) => void;
  onSelect?: (selectedRecords: LookUpItems) => void;
}

export default function LookUpModal({ selectedData, setSelectedData, onSelect }: LookUpListProps) {
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState("Code");
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [elapsed, setElapsed] = useState<number>(0);
  const startTimeRef = useRef<number>(0);
  const { openLookUp, setOpenLookUp, selectedLookUp, setSelectedLookUp, divisionID, branchID } =
    useThirteenMonthStore();

  const { data, isLoading, refetch } = useReportFilterLookUp(
    selectedLookUp,
    page,
    filterType,
    debouncedSearch,
    divisionID,
    branchID
  );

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

  const handleClose = () => {
    setOpenLookUp(false);
    setSelectedLookUp("");
    setSearchValue("");
  };

  return (
    <Modal
      opened={openLookUp}
      onClose={handleClose}
      header={`Select ${selectedLookUp}`}
      size="md"
      footer={
        <Flex className="gap-4">
          <Button onClick={handleClose} variant="outlineBlue">
            CLOSE
          </Button>
          <Button
            onClick={() => {
              onSelect?.(selectedData);

              setOpenLookUp(false);
            }}
            // disabled={selectedLocation }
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

        <DataTable<LookUpItems>
          idAccessor="id"
          columns={[
            { accessor: "code", title: `${selectedLookUp} Code` },
            { accessor: "name", title: `${selectedLookUp} Name` },
          ]}
          height={500}
          fetching={isLoading}
          onRowClick={({ record }) => setSelectedData!(record)}
          classNames={{
            header: "bg-[#EEEEEE] text-[#6d6d6d]",
            table: "border-[1px]",
            root: "border-[2px] rounded-md",
            pagination: "text-[#6d6d6d]",
          }}
          records={data?.items}
          selectedRecords={selectedData ? [selectedData] : []}
          onSelectedRecordsChange={(records) => {
            const lastSelected = records[records.length - 1];
            setSelectedData!(lastSelected ?? null);
          }}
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
