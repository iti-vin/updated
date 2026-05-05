import { Flex, Stack, Text, TextInput } from "@mantine/core";
import { useCutoffPeriodList } from "@shared/api/lookups";
import { CutoffPeriodItems } from "@shared/api/lookups/cutoffPeriodList";
import { Button, Modal, Select } from "@shared/components";
import { useGlobalStore } from "@shared/store";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import { DataTable } from "mantine-datatable";
import { useEffect, useRef, useState } from "react";

interface CutoffPeriodListProps {
  selectedCutoffRecords: CutoffPeriodItems[];
  setSelectedCutoffRecords?: (value: CutoffPeriodItems[]) => void;
  onSelectedCutoffRecordsChange?: (selectedCutoffRecords: CutoffPeriodItems[]) => void;
  onSelect?: (selectedCutoffRecord: CutoffPeriodItems[]) => void;
}

export function CutoffPeridListModal({
  selectedCutoffRecords,
  setSelectedCutoffRecords,
  onSelect,
}: CutoffPeriodListProps) {
  const { openCutoffPeriodList, setOpenCutoffPeriodList } = useGlobalStore();
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const startTimeRef = useRef<number>(0);
  const [elapsed, setElapsed] = useState<number>(0);
  const { data, isFetching, refetch } = useCutoffPeriodList(page, filterType, debouncedSearch);

  useEffect(() => {
    startTimeRef.current = performance.now();
  }, [page, filterType, debouncedSearch]);

  useEffect(() => {
    if (!isFetching && data) {
      const end = performance.now();
      setElapsed((end - startTimeRef.current) / 1000);
    }
  }, [isFetching, data]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchValue);
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchValue]);

  const handleRefresh = async () => {
    await refetch();
  };

  return (
    <Modal
      header="Cut Off Period"
      opened={openCutoffPeriodList}
      onClose={() => setOpenCutoffPeriodList(false)}
      size="md"
      isLoading={isFetching}
      footer={
        <Stack className="flex flex-row">
          <Button onClick={() => setOpenCutoffPeriodList(false)} variant="outlineBlue" children="CLOSE" />
          <Button
            onClick={() => onSelect!(selectedCutoffRecords)}
            disabled={selectedCutoffRecords?.length === 0}
            variant="gradient"
            children="SELECT"
          />
        </Stack>
      }>
      <Stack>
        <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10} className="h-[10%]">
          <Stack
            className="border-[#A8A8A8] flex flex-row items-center justify-between pl-4"
            style={{ border: "1px solid #A8A8A8", borderRadius: 10 }}>
            <Text size="sm" className="w-1/4 poppins text-sm whitespace-nowrap" fw={200} color="#969696">
              Search By:
            </Text>
            <Select
              variant="outline"
              size="md"
              radius={8}
              value={filterType}
              onChange={(val) => setFilterType(val!)}
              data={["Code", "Name"]}
              className="w-3/4"
              styles={{
                input: { fontWeight: 500, fontSize: "14px", fontFamily: "Poppins", border: "none", color: "#6D6D6D" },
              }}
            />
          </Stack>

          <TextInput
            variant="outline"
            size="md"
            placeholder="Search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.currentTarget.value)}
            radius={8}
            className="w-1/2"
            leftSection={<IconSearch color="#6d6d6d" size={18} stroke={2} />}
            styles={{ input: { border: "1px solid #A8A8A8", fontWeight: 500, fontFamily: "Poppins" } }}
          />
          <Button variant="outlineGray" size="sm" leftSection={<IconRefresh />} onClick={handleRefresh}>
            Refresh
          </Button>
        </Flex>
        <Stack className="h-[350px]">
          <DataTable<CutoffPeriodItems>
            records={data?.items || []}
            columns={[
              {
                accessor: "period",
                title: "Period",
                render: (item) => toTitleCase(item.period?.name || "-"),
              },
              {
                accessor: "paymentFrequency",
                title: "Payment Frequency",
                render: (item) => toTitleCase(item.paymentFrequency?.name || "-"),
              },
              {
                accessor: "name",
                title: "Cut Off Period",

                render: (item) => {
                  return AbbreviatedMonthDateRange(item.dateRange?.dateFrom || "-", item.dateRange?.dateTo || "-");
                },
              },

              {
                accessor: "datePayoutSchedule",
                title: "Payout Schedule",
                render: (item) => DateTimeUtils.getIsoDateWord(item.datePayoutSchedule || "-"),
              },
            ]}
            fetching={isFetching}
            idAccessor="id"
            key="date"
            onRowClick={({ record }) => setSelectedCutoffRecords!([record])}
            classNames={{
              header: "bg-[#EEEEEE] text-[#6d6d6d]",
              table: "border-[1px]",
              root: "border-[2px] rounded-md",
              pagination: "text-[#6d6d6d]",
            }}
            selectedRecords={selectedCutoffRecords}
            onSelectedRecordsChange={setSelectedCutoffRecords}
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
      </Stack>
    </Modal>
  );
}
