import { Flex, Select, Stack, Text, TextInput } from "@mantine/core";

import { Button, Modal } from "@shared/components";
import { useGlobalStore } from "@shared/store";
import { IconChevronDown, IconRefresh, IconSearch } from "@tabler/icons-react";
import { DataTable } from "mantine-datatable";
import { useEffect, useRef, useState } from "react";
import Container from "@/layout/main/container";
import { usePayrollListQuery } from "@shared/api/lookups";
import { PayrollItems } from "@shared/api/lookups/payroll";
import { SelectionMode } from "@shared/assets/enums/Modal";
import { toTitleCase } from "@shared/utils/sharedUtils";

interface PayrollListModalProps {
  selectedRecords: PayrollItems[];
  setSelectedRecords?: (value: PayrollItems[]) => void;
  onSelectedRecordsChange?: (selectedRecords: PayrollItems[]) => void;
  onSelect?: (selectedRecords: PayrollItems[]) => void;
  selectionMode?: SelectionMode;
}

export default function PayrollListModal({
  selectedRecords,
  setSelectedRecords,
  onSelect,
  selectionMode = SelectionMode.Single,
}: PayrollListModalProps) {
  const { openPayrollList, setOpenPayrollList } = useGlobalStore();
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState("Code");
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [elapsed, setElapsed] = useState<number>(0);
  const startTimeRef = useRef<number>(0);

  const { data, isFetching, refetch } = usePayrollListQuery(page, filterType, debouncedSearch);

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

  return (
    <Modal
      opened={openPayrollList}
      onClose={() => setOpenPayrollList(false)}
      header="Select Payroll Item"
      size="sm"
      footer={
        <Stack className="flex flex-row">
          <Button onClick={() => setOpenPayrollList(false)} variant="outlineBlue" children="CLOSE" />
          <Button
            onClick={() => onSelect!(selectedRecords)}
            disabled={selectedRecords.length === 0}
            variant="gradient"
            children="SELECT"
          />
        </Stack>
      }>
      <Container>
        <Flex direction={{ base: "column", sm: "row" }} align="start" gap={10} className="h-14">
          <Stack
            className="border-[#A8A8A8] flex flex-row items-center justify-between pl-4"
            style={{ border: "1px solid #A8A8A8", borderRadius: 10 }}>
            <Text size="sm" className="w-2/5" fw={200} c={"#6d6d6d"}>
              Search By:
            </Text>
            <Select
              variant="outline"
              size="md"
              radius={8}
              value={filterType}
              onChange={(val) => setFilterType(val!)}
              data={["Code", "Name"]}
              rightSection={<IconChevronDown color="#6d6d6d" size={18} />}
              className="w-full"
              styles={{ input: { fontWeight: 500, fontFamily: "Poppins", border: "none" } }}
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
          <IconRefresh
            className="cursor-pointer rounded-md p-1"
            style={{ background: "transparent", border: "1px solid #a8a8a8" }}
            size={40}
            color="#6d6d6d"
            onClick={() => refetch()}
          />
        </Flex>
        <DataTable<PayrollItems>
          records={data?.items || []}
          columns={[
            { accessor: "code", title: "Code" },
            { accessor: "name", title: "Name", render: (row) => toTitleCase(row.name) },
          ]}
          fetching={isFetching}
          idAccessor="id"
          key="date"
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
          classNames={{
            header: "bg-[#EEEEEE] text-[#6d6d6d]",
            table: "border-[1px]",
            root: "border-[2px] rounded-md",
            pagination: "text-[#6d6d6d]",
          }}
          selectedRecords={selectedRecords}
          onSelectedRecordsChange={(records) => {
            if (selectionMode! === SelectionMode.Single) {
              const lastSelected = records[records.length - 1];
              setSelectedRecords!(lastSelected ? [lastSelected] : []);
              return;
            }
            setSelectedRecords?.(records);
          }}
          striped={true}
          highlightOnHover={true}
          withTableBorder={true}
          className="select-none"
          page={page}
          onPageChange={setPage}
          totalRecords={data?.total!}
          recordsPerPage={10}
          paginationText={({ totalRecords }) => `${totalRecords} items found in (${elapsed.toFixed(1)}) seconds`}
        />
      </Container>
    </Modal>
  );
}
