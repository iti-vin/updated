import { Flex, ModalProps, Stack, Text } from "@mantine/core";
import { Button, Modal, Select, TextInput } from "@shared/components";
import { useDashboardStore } from "../../../store";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import { Items } from "../../../models/response/cutOffPeriod";
import { DataTable } from "mantine-datatable";
import { useDashboardQuery } from "../../../hooks/useDashboardQuery";
import { DateTimeUtils, AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import LookUpPagination from "@shared/modules/maintenance/components/LookUpPagination";
import { useEffect, useState } from "react";
import ModalFooterButton from "@shared/ui/modals/footer";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { useFetchingTime } from "@shared/modules/maintenance/hooks/useFetchingTime";

export default function CutOffPeriodModal({ opened, onClose }: ModalProps) {
  const {
    setOpenDialog,
    setCutOffRecords,
    filterText,
    setFilterText,
    selectedRecords,
    setSelectedRecords,
    setSelectedCutOff,
  } = useDashboardStore();

  const [filterType, setFilterType] = useState("Cutoff Period");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  const { cutOffData, isFetching, refetch } = useDashboardQuery({
    page: page,
    pageSize: pageSize,
    filterType: filterType,
    search: filterText,
  });

  useEffect(() => {
    if (cutOffData?.items) {
      setCutOffRecords(cutOffData.items);
    }
  }, [cutOffData, setCutOffRecords]);

  const elapsed = useFetchingTime({
    deps: [page, filterType, filterText],
    isFetching,
    data: cutOffData,
  });

  const handleClick = () => {
    setLoading(true);
    refetch();

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const handleClose = () => {
    onClose();
    setSelectedRecords([]);
    setPage(1);
    setPageSize(15);
  };

  const handleSelectedCutoff = () => {
    if (selectedRecords.length === 1) {
      const selected = selectedRecords[0];
      const label = AbbreviatedMonthDateRange(selected.dateRange?.dateFrom || "-", selected.dateRange?.dateTo || "-");
      setSelectedCutOff(selected.id, label, selected.dateRange?.dateFrom || undefined);
      setOpenDialog("");
    }
  };
  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setPage(value);
  };

  return (
    <Modal
      header="Cut Off Period"
      size="lookup"
      opened={opened}
      onClose={handleClose}
      footer={
        <ModalFooterButton
          labelClose="Close"
          labelSubmit="Select"
          handleClose={handleClose}
          handleSubmit={handleSelectedCutoff}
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
              styles={{ input: { fontWeight: 400, border: "none", color: "#6d6d6d" }, dropdown: { color: "#6d6d6d" } }}
              variant="outline"
              size="sm"
              data={["Period", "Payment Frequency", "Cutoff Period", "Payout Schedule"]}
              radius={8}
              allowDeselect={false}
              value={filterType}
              onChange={(val) => {
                if (!val) return;
                setFilterType(val as any);
              }}
              placeholder="Select period"
            />
          </Flex>
          <Stack
            className="border-[var(--gray)] flex flex-row items-center justify-between pl-4 w-[50%] h-full"
            style={{ border: "1px solid var(--gray)", borderRadius: 7 }}>
            <IconSearch color="var(--dark-gray)" size={22} />
            <TextInput
              variant="outline"
              placeholder="Search..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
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

        <DataTable<Items>
          records={cutOffData?.items ?? []}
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
          height={500}
          classNames={{
            header: "bg-[#EEEEEE] text-[#6d6d6d]",
            table: "border-[1px]",
            root: "border-[2px] rounded-md",
          }}
          selectedRecords={selectedRecords}
          allRecordsSelectionCheckboxProps={{
            disabled: true,
          }}
          onRowClick={({ record }) => {
            setSelectedRecords!([record]);
          }}
          onSelectedRecordsChange={(records) => {
            const lastSelected = records[records.length - 1];
            const alreadySelected = selectedRecords.some((r) => r.id === lastSelected.id);
            if (alreadySelected) {
              return;
            }
            setSelectedRecords!(lastSelected ? [lastSelected] : []);
          }}
          striped
          highlightOnHover
          withTableBorder
          className="select-none shadow-sm"
          noRecordsText="No cut off period available"
        />

        <LookUpPagination
          recordsLength={cutOffData?.total ?? 0}
          pageSize={cutOffData?.items?.length ?? 0}
          time={String(elapsed.toFixed(2))}
          currentPage={cutOffData?.page ?? 0}
          pageCount={cutOffData?.pageCount}
          startNumber={convertNegativeToZero(
            cutOffData?.items?.length! >= 1 ? (cutOffData?.page! - 1) * cutOffData?.pageSize! + 1 : 0
          )}
          lastNumber={Math.min(cutOffData?.page! * cutOffData?.pageSize!, cutOffData?.total!)}
          onPageSizeChange={handlePageSizeChange}
          onPageNumberChange={handlePageChange}
        />
      </Stack>
    </Modal>
  );
}
