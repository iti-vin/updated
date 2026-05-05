import { useSchedule } from "@shared/api/lookups";
import { useEffect, useState } from "react";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { useChangeOfScheduleStore } from "@/modules/menu/ChangeSchedule/store";
import { SchedulesItems } from "@/modules/menu/ChangeSchedule/assets/Types";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { SelectionMode } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useDebouncedValue } from "@shared/modules/maintenance/hooks/useSearchDebounce";
import { useFetchingTime } from "@shared/modules/maintenance/hooks/useFetchingTime";
import { Button, DataTable, Modal, TextInput, Select } from "@shared/components";
import { Flex, Stack, Text } from "@mantine/core";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import LookUpPagination from "@shared/modules/maintenance/components/LookUpPagination";

interface Props {
  selectedRecords: SchedulesItems[];
  setSelectedRecords?: (value: SchedulesItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: SchedulesItems[]) => void;
  onSelect?: (selectedRecords: SchedulesItems[]) => void;
  selectionMode?: SelectionMode;
}

export default function ScheduleListModal({
  selectedRecords,
  setSelectedRecords,
  onSelect,
  selectionMode = SelectionMode.Single,
}: Props) {
  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { openSchedule, setOpenSchedule } = useChangeOfScheduleStore();

  useEffect(() => {
    setPage(1);
    setPageSize(15);
  }, [debouncedSearch]);

  const { data, isFetching, refetch } = useSchedule(page, pageSize, filterType, debouncedSearch);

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

  useEffect(() => {
    refetch();
  }, [page, pageSize]);

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  const rndrFooter = () => {
    return (
      <ModalFooterButton
        labelClose="Close"
        labelSubmit="Select"
        handleClose={() => setOpenSchedule(false)}
        handleSubmit={() => onSelect!(selectedRecords)}
      />
    );
  };

  return (
    <Modal
      opened={openSchedule}
      onClose={() => setOpenSchedule(false)}
      header="Select Schedule"
      size="lookup"
      footer={rndrFooter()}>
      <Stack className="w-full h-full overflow-hidden">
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
                size={14}
                color="var(--dark-gray)"
                className={` ${loading ? "animate-spin" : ""}`}
                style={{ animationDuration: "1s", animationDirection: "reverse" }}
              />
            }>
            <Text className="font-semibold text-sm">Refresh</Text>
          </Button>
        </Flex>

        <DataTable<SchedulesItems>
          records={data?.items ?? []}
          isLoading={isFetching}
          idAccessor="id"
          key="date"
          withColumnBorders
          selectable={true}
          onRowClick={({ record }) => {
            if (selectionMode! === SelectionMode.Single) {
              setSelectedRecords!([record]);
            } else {
              const isAlreadySelected = selectedRecords.some((r) => r.id === record.id);
              setSelectedRecords!(
                isAlreadySelected ? selectedRecords.filter((r) => r.id !== record.id) : [...selectedRecords, record]
              );
            }
          }}
          allRecordsSelectionCheckboxProps={{
            disabled: selectionMode! === SelectionMode.Single ? true : false,
          }}
          columns={[
            { accessor: "code", title: "Schedule Code" },
            {
              accessor: "name",
              title: " Schedule Name",
              render: (row: SchedulesItems) => {
                return <p className="whitespace-nowrap">{toTitleCase(row.name)}</p>;
              },
            },
            {
              accessor: "timeIn",
              title: "Time In",
              render: (row: SchedulesItems) => {
                return DateTimeUtils.timeSecondsToUnits(row.timeIn);
              },
            },
            {
              accessor: "timeOut",
              title: "Time Out",
              render: (row: SchedulesItems) => {
                return DateTimeUtils.timeSecondsToUnits(row.timeOut);
              },
            },
            {
              accessor: "breakIn",
              title: "Break In",
              render: (row: SchedulesItems) => {
                return DateTimeUtils.timeSecondsToUnits(row.breakIn);
              },
            },
            {
              accessor: "breakOut",
              title: "Break Out",
              render: (row: SchedulesItems) => {
                return DateTimeUtils.timeSecondsToUnits(row.breakOut);
              },
            },
            {
              accessor: "shiftType.name",
              title: "Day Type",
              render: (row: SchedulesItems) => {
                return toTitleCase(row.shiftType.name);
              },
            },
          ]}
          selectedRecords={selectedRecords}
          onSelectedRecordsChange={(records) => {
            if (selectionMode! === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              const alreadySelected = selectedRecords.some((r) => r.id === lastSelected.id);
              if (alreadySelected) {
                return;
              }
              setSelectedRecords!(lastSelected ? [lastSelected] : []);
            } else {
              setSelectedRecords!(records);
            }
          }}
        />

        <LookUpPagination
          recordsLength={data?.total ?? 0}
          pageSize={data?.items.length ?? 0}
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
