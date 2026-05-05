import { ActionIcon, Box, Flex, Grid, Pagination, Group, Select, Stack, Text, TextInput, Tooltip } from "@mantine/core";
import { Button, Modal } from "@shared/components";
import { useState } from "react";
import { IconCaretDownFilled, IconRefresh, IconSearch } from "@tabler/icons-react";
import { DataTable } from "mantine-datatable";
import styles from "@shared/assets/styles/lookup.module.css";
import { usePayrollParameterStore } from "@/modules/settings/Payroll Parameter/store/store";
import { PayrollItems } from "@/modules/settings/Payroll Parameter/models/response/payrollParameterModel";

interface PayrollItemsListProps {
  selectedPayrollItems: PayrollItems[];
  setSelectedPayrollItems?: (value: PayrollItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: PayrollItems[]) => void;
  onSelect?: (selectedRecords: PayrollItems[]) => void;
}

export default function PayrollItemsListModal({
  selectedPayrollItems,
  setSelectedPayrollItems,
  onSelect,
}: PayrollItemsListProps) {
  // const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState("Code");
  const [searchValue, setSearchValue] = useState("");
  // const [debouncedSearch, setDebouncedSearch] = useState("");
  // const [elapsed, setElapsed] = useState<number>(0);
  // const startTimeRef = useRef<number>(0);
  const { openPayrollItems, setOpenPayrollItems } = usePayrollParameterStore();

  // const { data, isLoading } = useLocationOptions(1, filterType, debouncedSearch);

  // useEffect(() => {
  //   startTimeRef.current = performance.now();
  //   refetch();
  // }, [page, filterType, debouncedSearch, refetch]);

  // useEffect(() => {
  //   if (!isLoading && data) {
  //     const end = performance.now();
  //     setElapsed((end - startTimeRef.current) / 1000);
  //   }
  // }, [isLoading, data]);

  // useEffect(() => {
  //   const timeout = setTimeout(() => {
  //     setDebouncedSearch(searchValue);
  //   }, 500);

  //   return () => clearTimeout(timeout);
  // }, [searchValue]);

  return (
    <Modal
      opened={openPayrollItems}
      onClose={() => setOpenPayrollItems(false)}
      header="Payroll Item List"
      size="md"
      footer={
        <Flex className="gap-4">
          <Button onClick={() => setOpenPayrollItems(false)} variant="outlineBlue">
            CLOSE
          </Button>
          <Button
            onClick={() => {
              onSelect?.(selectedPayrollItems);

              setOpenPayrollItems(false);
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

        <DataTable<PayrollItems>
          idAccessor="id"
          columns={[
            { accessor: "code", title: "Payroll Item Code" },
            { accessor: "name", title: "Payroll Item Name" },
          ]}
          height={500}
          // fetching={isLoading}
          onRowClick={({ record }) => setSelectedPayrollItems!([record])}
          classNames={{
            header: "bg-[#EEEEEE] text-[#6d6d6d]",
            table: "border-[1px]",
            root: "border-[2px] rounded-md",
            pagination: "text-[#6d6d6d]",
          }}
          // records={data?.items}
          records={[]}
          selectedRecords={selectedPayrollItems}
          onSelectedRecordsChange={setSelectedPayrollItems}
          striped={true}
          highlightOnHover={true}
          withTableBorder={true}
          className="select-none"
          // page={page}
          // onPageChange={setPage}
          // totalRecords={data?.total!}
          // recordsPerPage={data?.pageSize!}
          // paginationText={({ totalRecords }) => `${totalRecords} items found in (${elapsed.toFixed(1)}) seconds`}
        />

        <Group justify={"space-between"} align="center">
          <Flex>
            <Text size="sm" className="text-gray-500">
              Showing{" "}
              <select
                className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
                value={10}
                onChange={(e) => console.log(e)}>
                <option value="10">10</option>
                <option value="20">50</option>
                <option value={100}>All</option>
              </select>{" "}
              data out of 10 entries found in 1.00 seconds
            </Text>
          </Flex>
          <Pagination onChange={() => {}} total={10} size="sm" value={1} />
        </Group>
      </Stack>
    </Modal>
  );
}
