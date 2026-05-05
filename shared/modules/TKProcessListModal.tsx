import { ActionIcon, Box, Grid, Select, Stack, Text, TextInput, Tooltip } from "@mantine/core";
import { useTKProcessListQuery } from "@shared/api/lookups";
import { Modal } from "@shared/components";
import { IconCaretDownFilled, IconRefresh, IconSearch } from "@tabler/icons-react";
import { DataTable } from "mantine-datatable";
import { useEffect, useRef, useState } from "react";
import styles from "./style/tkProcessList.module.css";
import { SelectionMode } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { TKProcessListItems } from "@shared/api/lookups/tkProcessList";
import { useGlobalStore } from "@shared/store";
import { toTitleCase } from "@shared/utils/sharedUtils";

interface ModalProps {
  selectedRecords: TKProcessListItems[];
  setSelectedRecords?: (value: TKProcessListItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: TKProcessListItems[]) => void;
  onSelect?: (selectedRecords: TKProcessListItems[]) => void;
  selectionMode?: SelectionMode;
}

export default function TKProcessListModal({
  selectedRecords,
  setSelectedRecords,
  onSelect,
  selectionMode = SelectionMode.Single,
}: ModalProps) {
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState("Code");
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [elapsed, setElapsed] = useState<number>(0);
  const startTimeRef = useRef<number>(0);
  const { openTKProcess, setOpenTKProcess } = useGlobalStore();
  const { data, isLoading, refetch } = useTKProcessListQuery(page, filterType, debouncedSearch);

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
      opened={openTKProcess}
      onClose={() => setOpenTKProcess(false)}
      header="TK Process List"
      size="md"
      footer={
        <ModalFooterButton
          labelClose="Close"
          labelSubmit="Select"
          handleClose={() => setOpenTKProcess(false)}
          handleSubmit={() => {
            onSelect?.(selectedRecords);
            setOpenTKProcess(false);
          }}
          disabled={selectedRecords.length === 0}
        />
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
              placeholder="Search"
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
                <ActionIcon variant="transparent" color="#A8A8A8" onClick={() => refetch()}>
                  <IconRefresh color="#969696" className="h-12 w-12" />
                </ActionIcon>
              </Box>
            </Tooltip>
          </Grid.Col>
        </Grid>

        <DataTable<TKProcessListItems>
          records={data?.items || []}
          columns={[
            {
              accessor: "documentNo",
              title: "Document No.",
              render: (row) => row.documentNo,
            },
            {
              accessor: "name",
              title: "Name",
              render: (row) => toTitleCase(row.cutOff.name),
            },
            {
              accessor: "paymentFrequency",
              title: "Payment Frequency",
              render: (row) => row.cutOff.paymentFrequency.name,
            },
          ]}
          height={500}
          fetching={isLoading}
          idAccessor="id"
          key="date"
          onRowClick={({ record }) => setSelectedRecords!([record])}
          classNames={{
            header: "bg-[var(--dirtyWhite)] text-[var(--dark-gray)]",
            table: "border",
            root: "border-2 rounded-md",
            pagination: "text-[var(--dark-gray)]",
          }}
          selectedRecords={selectedRecords}
          onSelectedRecordsChange={(records) => {
            if (selectionMode! === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              setSelectedRecords!(lastSelected ? [lastSelected] : []);
              return;
            }
            setSelectedRecords!(records);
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
