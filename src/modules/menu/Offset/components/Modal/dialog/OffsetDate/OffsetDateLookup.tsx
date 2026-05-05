import { useEffect, useMemo, useState } from "react";
import { Flex, Stack, Text } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { Modal, Select, TextInput } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { MaintenanceDataTable } from "@shared/modules/maintenance/components/DataTable";

import { OffsetServices } from "../../../../services/api";
import { SuggestedOffsetDate, SuggestedOffsetItem } from "../../../../models/response";
import { IconCaretDownFilled, IconCaretUpFilled, IconRefresh, IconSearch } from "@tabler/icons-react";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useAuthGlobalStore } from "@shared/store/auth";
import { useOffsetStore } from "@/modules/menu/Offset/store";
import LookUpPagination from "@shared/modules/maintenance/components/LookUpPagination";

interface Props {
  opened: boolean;
  onClose: () => void;
  onSelect: (record: SuggestedOffsetItem) => void;
  selectedRecord?: SuggestedOffsetItem | null;
  setSelectedRecord?: (value: SuggestedOffsetItem | null) => void;
}

function useTablePagination<T>({
  items,
  page,
  pageSize,
  search,
  filterFn,
}: {
  items: T[];
  page: number;
  pageSize: number;
  search: string;
  filterFn: (item: T, search: string) => boolean;
}) {
  const filteredItems = useMemo(() => {
    const term = search.toLowerCase().trim();
    return items.filter((item) => filterFn(item, term));
  }, [items, search, filterFn]);

  const paginatedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredItems.slice(start, start + pageSize);
  }, [filteredItems, page, pageSize]);

  return {
    filteredItems,
    paginatedItems,
  };
}

export default function OffsetDateLookup({ opened, onClose, onSelect, selectedRecord, setSelectedRecord }: Props) {
  const [tempSelected, setTempSelected] = useState<SuggestedOffsetItem | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState<"Date" | "Schedule" | "Actual In" | "Actual Out">("Date");
  const [selectOpened, setSelectOpened] = useState(false);

  const { jwt } = useAuthGlobalStore();
  const { employee } = useOffsetStore();
  const canFetchEmployee = employee.id !== 0 && ["2", "8"].includes(jwt?.UserGroupId ?? "");
  const [executionTime, setExecutionTime] = useState<string>("0.001");
  const [loading, setLoading] = useState(false);

  const { data, isFetching, refetch } = useQuery<SuggestedOffsetDate>({
    queryKey: canFetchEmployee ? ["suggested_employee_off_date", employee.id] : ["suggested_off_date"],
    queryFn: async () => {
      const startTime = performance.now();
      const result = (await canFetchEmployee)
        ? OffsetServices.getSuggestOFFDateByEmployeeId(employee.id)
        : OffsetServices.getSuggestOFFDate();
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    enabled: employee.id === 0 || canFetchEmployee,
  });

  const handleSelect = () => {
    if (!tempSelected) return;
    setSelectedRecord?.(tempSelected);
    onSelect(tempSelected);
    onClose();
  };

  const handleClick = () => {
    setLoading(true);
    refetch();

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const offsetFilter = (item: SuggestedOffsetItem, term: string, filterBy: string) => {
    switch (filterBy) {
      case "Date":
        return DateTimeUtils.getIsoDateWord(item.date).toLowerCase().includes(term);
      case "Schedule":
        return item.schedule.name.toLowerCase().includes(term);
      case "Actual In":
        return DateTimeUtils.getIsoTimeDefaultWithUnits(item.actual?.dateFrom!).toLowerCase().includes(term);
      case "Actual Out":
        return DateTimeUtils.getIsoTimeDefaultWithUnits(item.actual.dateTo!).toLowerCase().includes(term);
      default:
        return true;
    }
  };
  const { filteredItems, paginatedItems } = useTablePagination<SuggestedOffsetItem>({
    items: data?.items ?? [],
    page,
    pageSize,
    search,
    filterFn: (item, term) => offsetFilter(item, term, filterBy),
  });
  const displayPageSize = Math.min(pageSize, filteredItems.length);

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };
  const handlePageChange = (value: number) => {
    setPage(value);
  };

  useEffect(() => {
    if (opened) setTempSelected(selectedRecord ?? null);
  }, [opened, selectedRecord]);

  useEffect(() => {
    if (opened) {
      refetch();
    }
  }, [opened, refetch]);

  return (
    <Modal
      opened={opened}
      canClose
      onClose={onClose}
      header="Select Offset Date"
      size="lookup"
      footer={
        <ModalFooterButton
          labelClose="Close"
          labelSubmit="Select"
          handleClose={onClose}
          handleSubmit={handleSelect}
          disabled={tempSelected?.date === ""}
        />
      }>
      <Stack className="w-full h-full">
        {/* Toolbar */}
        <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10} className="h-11">
          <Flex
            align="center"
            px="md"
            gap="xs"
            className="border rounded-md h-full bg-white"
            style={{ borderColor: "var(--gray)" }}>
            <Text
              className="w-auto whitespace-nowrap text-[var(--dark-gray)] font-normal text-sm"
              children="Search By:"
            />

            <Select
              variant="outline"
              size="sm"
              radius={8}
              value={filterBy}
              onChange={(val) => {
                if (!val) return;
                setFilterBy(val as any);
              }}
              data={["Date", "Schedule", "Actual In", "Actual Out"]}
              rightSection={
                selectOpened ? (
                  <IconCaretUpFilled color="var(--dark-gray)" size={18} />
                ) : (
                  <IconCaretDownFilled color="var(--dark-gray)" size={18} />
                )
              }
              onDropdownOpen={() => setSelectOpened(true)}
              onDropdownClose={() => setSelectOpened(false)}
              styles={{ input: { fontWeight: 500, border: "none" } }}
            />
          </Flex>
          <Stack
            className="border-[var(--gray)] bg-white flex flex-row items-center justify-between pl-4 w-[52%] h-full"
            style={{ border: "1px solid var(--gray)", borderRadius: 7 }}>
            <IconSearch color="var(--dark-gray)" size={22} />
            <TextInput
              variant="outline"
              placeholder="Search"
              size="md"
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              radius={8}
              styles={{ input: { border: "none", fontWeight: 500, height: "fit" } }}
            />
          </Stack>
          <Flex
            className="w-[110px] h-full items-center gap-2 border border-[var(--gray)] px-4 py-[13.5px] rounded-lg hover:cursor-pointer"
            onClick={handleClick}>
            <IconRefresh
              color="var(--dark-gray)"
              className={` ${loading ? "animate-spin" : ""}`}
              style={{ animationDuration: "1s", animationDirection: "reverse" }}
            />
            <Text children="Refresh" className="text-[var(--dark-gray)] font-semibold text-sm" />
          </Flex>
        </Flex>

        {/* Table */}
        <MaintenanceDataTable<SuggestedOffsetItem>
          selectable
          idAccessor="date"
          records={paginatedItems}
          fetching={isFetching}
          columns={[
            {
              accessor: "date",
              title: "OS Date",
              render: (row) => DateTimeUtils.getIsoDateWord(row.date),
            },
            { accessor: "schedule.name", title: "Schedule" },
            {
              accessor: "actual.dateFrom",
              title: "Actual In",
              render: (row) => DateTimeUtils.getIsoTimeDefaultWithUnits(row.actual.dateFrom),
            },
            {
              accessor: "actual.dateTo",
              title: "Actual Out",
              render: (row) => DateTimeUtils.getIsoTimeDefaultWithUnits(row.actual.dateTo),
            },
          ]}
          selectedRecords={tempSelected ? [tempSelected] : []}
          onRowClick={({ record }) => {
            if (tempSelected?.date === record.date) {
              setTempSelected(record);
            } else {
              setTempSelected(tempSelected?.date === record.date ? null : record);
            }
          }}
          allRecordsSelectionCheckboxProps={{
            disabled: true,
          }}
          onSelectedRecordsChange={(records) => {
            const lastSelected = records[records.length - 1] ?? null;
            if (tempSelected?.date === lastSelected.date) {
              setTempSelected(lastSelected);
            } else {
              setTempSelected(lastSelected);
            }
          }}
        />
        {/* Pagination */}
        <LookUpPagination
          pageSize={displayPageSize ?? 0}
          recordsLength={filteredItems.length ?? 0}
          currentPage={page}
          pageCount={Math.ceil((filteredItems.length ?? 0) / pageSize)}
          startNumber={filteredItems.length ? (page - 1) * pageSize + 1 : 0}
          lastNumber={Math.min(page * pageSize, filteredItems.length)}
          time={executionTime}
          onPageSizeChange={handlePageSizeChange}
          onPageNumberChange={handlePageChange}
        />
      </Stack>
    </Modal>
  );
}
