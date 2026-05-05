import { SuggestedOvertimeDate, SuggestedOvertimeItem } from "@/modules/menu/Overtime/models/response";
import { OvertimeServices } from "@/modules/menu/Overtime/services/api";
import { useOvertimeStore } from "@/modules/menu/Overtime/store";
import { Flex, Stack, Text } from "@mantine/core";
import { Modal, Select, TextInput } from "@shared/components";
import { MaintenanceDataTable } from "@shared/modules/maintenance/components/DataTable";
import { useAuthGlobalStore } from "@shared/store/auth";
import ModalFooterButton from "@shared/ui/modals/footer";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import LookUpPagination from "@shared/modules/maintenance/components/LookUpPagination";

export interface NewRequestOTDateProps {
  opened: boolean;
  onClose: () => void;
  selectedRecord?: SuggestedOvertimeItem | null;
  setSelectedRecord?: (value: SuggestedOvertimeItem | null) => void;
  onSelectedRecordChange?: (record: SuggestedOvertimeItem | null) => void;
  onSelect?: (record: SuggestedOvertimeItem | null) => void;
}

export type FilterBy = "Date" | "Schedule" | "Actual In" | "Actual Out";

export default function NewRequestOTDate(props: NewRequestOTDateProps) {
  const { opened, onClose, selectedRecord, setSelectedRecord, onSelect } = props;
  const [tempSelectedRecord, setTempSelectedRecord] = useState<SuggestedOvertimeItem | null>(null);

  useEffect(() => {
    if (opened) setTempSelectedRecord(selectedRecord ?? null);
  }, [opened, selectedRecord]);

  const [_, setPage] = useState(1);
  const { jwt } = useAuthGlobalStore();
  const { employee } = useOvertimeStore();

  const canFetchEmployee = employee.id !== 0 && ["2", "8"].includes(jwt?.UserGroupId ?? "");

  const [executionTime, setExecutionTime] = useState<string>("0.000");
  const { data, isFetching, refetch } = useQuery<SuggestedOvertimeDate>({
    queryKey: canFetchEmployee ? ["suggested_employee_ot_date", employee.id] : ["suggested_ot_date"],

    queryFn: async () => {
      const startTime = performance.now();
      const result = (await canFetchEmployee)
        ? OvertimeServices.getSuggestOTDateByEmployeeId(employee.id)
        : OvertimeServices.getSuggestOTDate();
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },

    enabled: employee.id === 0 || canFetchEmployee,
  });

  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState<FilterBy>("Date");

  const filteredItems = useMemo(() => {
    if (!data?.items) return [];

    const term = search.toLowerCase().trim();

    return data.items.filter((item) => {
      switch (filterBy) {
        case "Date":
          return DateTimeUtils.getIsoDateWord(item.date).toLowerCase().includes(term);

        case "Schedule":
          return item.schedule?.name?.toLowerCase().includes(term);

        case "Actual In":
          return DateTimeUtils.getIsoTimeDefaultWithUnits(item.actual?.dateFrom!).toLowerCase().includes(term);

        case "Actual Out":
          return DateTimeUtils.getIsoTimeDefaultWithUnits(item.actual?.dateTo!).toLowerCase().includes(term);

        default:
          return true;
      }
    });
  }, [data?.items, filterBy, search]);

  const handlePageChange = (value: number) => {
    setPage(value);
  };

  const rndrButton = () => (
    <ModalFooterButton
      labelClose="Close"
      labelSubmit="Select"
      handleClose={onClose}
      handleSubmit={() => {
        if (tempSelectedRecord?.date != "") {
          setSelectedRecord?.(tempSelectedRecord);
          onSelect?.(tempSelectedRecord);
        }
      }}
    />
  );
  const [loading, setLoading] = useState(false);
  const handleClick = () => {
    setLoading(true);
    refetch();

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <Modal opened={opened} onClose={onClose} header="Select Overtime Date" size="lookup" footer={rndrButton()}>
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
              setFilterBy(val as FilterBy);
            }}
            data={["Date", "Schedule", "Actual In", "Actual Out"]}
            styles={{ input: { fontWeight: 400, border: "none", color: "#6d6d6d" } }}
            classNames={{ options: "text-[var(--dark-gray)]" }}
          />
        </Flex>
        <Stack
          className="border-[var(--gray)] flex flex-row items-center justify-between pl-4 w-[45%] h-full"
          style={{ border: "1px solid var(--gray)", borderRadius: 7 }}>
          <IconSearch color="var(--dark-gray)" size={22} />
          <TextInput
            variant="outline"
            placeholder="Search"
            size="md"
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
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

      <MaintenanceDataTable<SuggestedOvertimeItem>
        selectable
        idAccessor="date"
        records={filteredItems}
        fetching={isFetching}
        columns={[
          {
            accessor: "date",
            title: "OT Date",
            render: (row: any) => DateTimeUtils.getIsoDateWord(row.date),
          },
          { accessor: "schedule.name", title: "Schedule" },
          {
            accessor: "actual.dateFrom",
            title: "Actual In",
            render: (row: any) => DateTimeUtils.getIsoTimeDefaultWithUnits(row.actual.dateFrom),
          },
          {
            accessor: "actual.dateTo",
            title: "Actual Out",
            render: (row: any) => DateTimeUtils.getIsoTimeDefaultWithUnits(row.actual.dateTo),
          },
        ]}
        selectedRecords={tempSelectedRecord ? [tempSelectedRecord] : []}
        onRowClick={({ record }) => {
          if (tempSelectedRecord?.date === record.date) {
            setTempSelectedRecord(record);
          } else {
            setTempSelectedRecord(tempSelectedRecord?.date === record.date ? null : record);
          }
        }}
        allRecordsSelectionCheckboxProps={{
          disabled: true,
        }}
        onSelectedRecordsChange={(records) => {
          const lastSelected = records[records.length - 1] ?? null;
          if (tempSelectedRecord?.date === lastSelected.date) {
            setTempSelectedRecord(lastSelected);
          } else {
            setTempSelectedRecord(lastSelected);
          }
        }}
      />
      {/* Pagination */}
      <LookUpPagination
        pageSize={data?.items.length! ?? 0}
        recordsLength={data?.items.length!}
        currentPage={1}
        pageCount={1}
        startNumber={data?.items.length! > 0 ? 1 : 0}
        lastNumber={data?.items.length!}
        time={executionTime}
        onPageSizeChange={undefined}
        onPageNumberChange={handlePageChange}
      />
    </Modal>
  );
}
