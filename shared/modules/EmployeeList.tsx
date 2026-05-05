import { Flex, Stack, Text } from "@mantine/core";
import { useEmployeeList } from "@shared/api/lookups";
import { Select } from "@shared/components";
import { Employee, EmployeeValues } from "@shared/api/lookups/employee";
import { Button, DataTable, Modal, TextInput } from "@shared/components";
import { useGlobalStore } from "@shared/store";
import { useState } from "react";
import { SelectionMode } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { useEmployeeListStore } from "./store/EmployeeListStore";
import { useDebouncedValue } from "./maintenance/hooks/useSearchDebounce";
import { useFetchingTime } from "./maintenance/hooks/useFetchingTime";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import LookUpPagination from "./maintenance/components/LookUpPagination";
import { useAuthGlobalStore } from "@shared/store/auth";

interface Props {
  selectedRecords: Employee[];
  setSelectedRecords?: (value: Employee[]) => void;
  onSelectedRecordsChange?: (selectedRecords: Employee[]) => void;
  onSelect?: (selectedRecords: Employee[]) => void;
  selectionMode?: SelectionMode;
  fromSetup?: string | null;
  hideSelected?: boolean;
  title?: string;
  opened?: boolean;
  onClose?: () => void;
}

export default function EmployeeList({
  selectedRecords,
  setSelectedRecords,
  onSelect,
  selectionMode = SelectionMode.Single,
  title = "Employee",
  fromSetup = null,
  hideSelected = false,
  opened,
  onClose,
}: Props) {
  const { openEmployeeList, setOpenEmployeeList } = useGlobalStore();
  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { jwt } = useAuthGlobalStore();

  const { approver, reviewer } = useEmployeeListStore();
  const { data, isFetching, refetch } = useEmployeeList(page, pageSize, filterType, debouncedSearch);

  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    refetch();

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const dataEmployee = hideSelected
    ? data?.items.filter((emp) => emp.id !== approver?.id && emp.id !== reviewer?.id)
    : data?.items;

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  const openModal = opened ? opened : openEmployeeList;

  const closeModal = () => {
    if (onClose) return onClose();

    setOpenEmployeeList(false);
    setSelectedRecords!([EmployeeValues]);
    setSearchValue("");
    setPage(1);
  };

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
    <Modal
      opened={openModal}
      onClose={closeModal}
      header={`Select ${title}`}
      size="lookup"
      footer={
        <ModalFooterButton
          labelClose="Close"
          labelSubmit="Select"
          handleClose={closeModal}
          handleSubmit={() => onSelect!(selectedRecords)}
        />
      }>
      <Stack className="w-full h-full overflow-hidden">
        <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10} className="h-11">
          <Flex
            align="center"
            px="md"
            gap="xs"
            className="border rounded-md h-full"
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
              styles={{ input: { fontWeight: 400, border: "none", color: "#6d6d6d" }, dropdown: { color: "#6d6d6d" } }}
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
              onChange={(e) => handleSearch(e.target.value)}
              onBlur={(e) => handleSearch(e.target.value)}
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
        <DataTable<Employee>
          records={dataEmployee || []}
          columns={[
            { accessor: "code", title: "Code" },
            { accessor: "name", title: "Name", width: "250px", render: (row) => row.name },
            {
              accessor: "company.branch.name",
              title: "Branch",
              render: (row) => toTitleCase(row?.company?.branch?.name || ""),
            },
            {
              accessor: "departmentId",
              title: "Department",
              render: (row) => toTitleCase(row?.company?.department?.name || ""),
            },
            ...(fromSetup == "Approval"
              ? [
                  { accessor: "reviewerName", title: "Reviewer Code-Name" },
                  {
                    accessor: "approverName",
                    title: "Approver Code-Name",
                  },
                ]
              : fromSetup == "Scheduler"
                ? [{ accessor: "schedulerName", title: "Scheduler Code-Name" }]
                : []),
          ]}
          isLoading={isFetching}
          rowClassName={(record) =>
            record.id === Number(jwt?.UserId) ? "opacity-50 pointer-events-none cursor-not-allowed" : ""
          }
          idAccessor="id"
          key="date"
          selectable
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
          styles={{
            header: { color: "rgba(109, 109, 109, 0.6)", fontWeight: 500 },
            root: { color: "rgba(0, 0, 0, 0.6)" },
            pagination: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
            },
          }}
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
    </Modal>
  );
}
