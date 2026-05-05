import { Employee } from "@shared/api/lookups/employee";
import { Flex, Stack, Text } from "@mantine/core";
import { Button, Select, TextInput } from "@shared/components";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import { DataTable } from "mantine-datatable";
import ErrorNotification from "@shared/components/error-toast";
import LookUpPagination from "@shared/modules/maintenance/components/LookUpPagination";
import { convertNegativeToZero } from "@shared/utils/useNumberUtils";
import { useState } from "react";
import { useDebouncedValue } from "@shared/modules/maintenance/hooks/useSearchDebounce";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useEmployeeList } from "@shared/api/lookups";
import { useFetchingTime } from "@shared/modules/maintenance/hooks/useFetchingTime";
import { formatName } from "@shared/utils/sharedUtils";

interface EmployeeListProps {
  selectedRecords: Employee[];
  setSelectedRecords?: (value: Employee[]) => void;
  onSelectedRecordsChange?: (selectedRecords: Employee[]) => void;
  onSelect?: (selectedRecords: Employee[]) => void;
  selectionMode?: "single" | "multiple";
  movements?: string[];

  hideSelected?: boolean;
}

export default function SelectEmployee({ hideSelected = false, ...props }: EmployeeListProps) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [searchValue, setSearchValue] = useState("");
  const [filterType, setFilterType] = useState("Name");
  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { approver, reviewer } = useEmployeeListStore();
  const { data, isFetching, refetch } = useEmployeeList(page, pageSize, filterType, debouncedSearch);

  const dataEmployee = hideSelected
    ? data?.items.filter((emp) => emp.id !== approver?.id && emp.id !== reviewer?.id)
    : data?.items;

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setPage(value);
  };

  const handleSearch = (search: string) => {
    setSearchValue(search);
    setPage(1);
  };

  return (
    <Stack className="h-full w-full" pt={60}>
      {props.movements!.toString() === "correction" && (
        <ErrorNotification
          status="note"
          errors={
            "Selecting one employee allows multiple correction types. Selecting multiple employees allows only one correction type."
          }
          message="Hello"
        />
      )}
      <Text fw={600} size="md" children="Employee List" />
      <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10}>
        <Flex
          align="center"
          px="md"
          gap="xs"
          className="border rounded-md h-full w-[35%]"
          style={{ borderColor: "var(--gray)" }}>
          <Text
            className="w-auto whitespace-nowrap text-[var(--dark-gray)] font-normal text-sm"
            children="Search By:"
          />
          <Select
            variant="outline"
            size="sm"
            radius={8}
            allowDeselect={false}
            value={filterType}
            onChange={(val) => {
              if (!val) return;
              setFilterType(val as any);
            }}
            data={["Code", "Name"]}
            classNames={{
              option: "text-nowrap",
            }}
            styles={{
              input: { fontWeight: 400, border: "none", color: "#6d6d6d" },
              dropdown: { color: "#6d6d6d", width: "250px" },
            }}
          />
        </Flex>
        <Stack
          className="border-[var(--gray)] flex flex-row items-center justify-between pl-4 w-full h-full"
          style={{ border: "1px solid var(--gray)", borderRadius: 7 }}>
          <IconSearch color="var(--dark-gray)" size={22} />
          <TextInput
            variant="outline"
            placeholder="Search"
            size="md"
            radius={8}
            value={searchValue}
            onChange={(e) => handleSearch(e.target.value)}
            onBlur={(e) => handleSearch(e.target.value)}
            styles={{ input: { border: "none", fontWeight: 500, height: "fit" } }}
          />
        </Stack>
        <Button
          variant="outlineGray"
          className="h-full min-w-[110px]"
          onClick={() => refetch()}
          leftSection={
            <IconRefresh
              size={18}
              color="var(--dark-gray)"
              style={{ animationDuration: "1s", animationDirection: "reverse" }}
            />
          }>
          <Text className="font-semibold text-sm">Refresh</Text>
        </Button>
      </Flex>
      <DataTable<Employee>
        records={dataEmployee || []}
        columns={[
          { accessor: "code", title: "Employee Code" },
          { accessor: "name", title: "Employee Name", width: "250px" },
          {
            accessor: "company.branch.name",
            title: "Branch",
            width: "120px",
            render: (row) => formatName(row.company?.branch?.name),
          },
          {
            accessor: "company.department.name",
            title: "Department",
            width: "120px",
            render: (row) => formatName(row.company?.department?.name),
          },
          {
            accessor: "company.position.name",
            title: "Position Level",
            render: (row) => formatName(row.company?.position?.name),
          },
          {
            accessor: "company.section.name",
            title: "Section",
            render: (row) => formatName(row.company?.section?.name),
          },
          {
            accessor: "company.division.name",
            title: "Division",
            render: (row) => formatName(row.company?.division?.name),
          },
        ]}
        fetching={isFetching}
        idAccessor="id"
        key="date"
        onRowClick={({ record }) => {
          if (props.selectionMode! === "single") {
            props.setSelectedRecords!([record]);
          } else {
            const isAlreadySelected = props.selectedRecords.some((r) => r.id === record.id);
            props.setSelectedRecords!(
              isAlreadySelected
                ? props.selectedRecords.filter((r) => r.id !== record.id)
                : [...props.selectedRecords, record]
            );
          }
        }}
        classNames={{
          header: "bg-[#EEEEEE] text-[#6d6d6d]",
          table: "border-[1px]",
          root: "border-[2px] rounded-md",
        }}
        selectedRecords={props.selectedRecords}
        onSelectedRecordsChange={(records) => {
          // single selection mode
          if (props.selectionMode! === "single") {
            const lastSelected = records[records.length - 1];
            props.setSelectedRecords!(lastSelected ? [lastSelected] : []);
          }
          // multiple selection mode
          else {
            props.setSelectedRecords!(records);
          }
        }}
        striped={true}
        highlightOnHover={true}
        withTableBorder={true}
        className="select-none"
      />

      <LookUpPagination
        recordsLength={data?.total ?? 0}
        pageSize={dataEmployee?.length ?? 0}
        time={String(elapsed.toFixed(2))}
        currentPage={page}
        pageCount={Math.ceil(data?.total! / data?.pageSize!)}
        startNumber={convertNegativeToZero(dataEmployee?.length! >= 1 ? (data?.page! - 1) * data?.pageSize! + 1 : 0)}
        lastNumber={Math.min(page * data?.pageSize!, data?.total!)}
        onPageSizeChange={handlePageSizeChange}
        onPageNumberChange={handlePageChange}
      />
    </Stack>
  );
}
