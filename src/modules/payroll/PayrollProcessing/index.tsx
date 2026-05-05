/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { DataTable } from "@shared/components";
import Header from "@/layout/main/container/header";
import StatusChip from "@shared/ui/display/StatusChip";
import { PayrollProcessingProvider } from "./context";
import { usePayrollProcessingStore } from "./components/store/main";
import { Filter, Pagination } from "./components";
import styles from "./index.module.css";

import { PayrollProcessingItems } from "./models/response/PayrollProcessing";
import { usePayrollProcessingAllFilingQuery } from "./api/query";
import { useState } from "react";
import { DataTableSortStatus } from "mantine-datatable";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { Modal } from "./components/dialog";

const PayrollProcessingContent = () => {
  const [pageSize, setPageSize] = useState(15);

  const { storedFilters, storedPage, setOpenNew, setOpenView, setDatePosted, setLoading, setViewItems } =
    usePayrollProcessingStore();
  const [sortBy, setSortBy] = useState("");
  const [ascDesc, toggleAscDesc] = useState(true);
  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<PayrollProcessingItems>>({
    columnAccessor: sortBy,
    direction: ascDesc ? "asc" : "desc",
  });

  const handleSortChange = (status: DataTableSortStatus<PayrollProcessingItems>) => {
    setSortStatus(status);
    setSortBy(status.columnAccessor);
    toggleAscDesc(!ascDesc);
  };

  const formattedFilters: Record<string, any> = {
    ...storedPage,
    PageSize: pageSize,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };

  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));

  const { data, isFetching, refetch, executionTime } = usePayrollProcessingAllFilingQuery({
    storedFilters,
    sortFilter,
  });

  const onRefresh = async () => {
    setLoading(true);
    try {
      await refetch();
    } finally {
      setLoading(false);
    }
  };
  return (
    <Stack className={styles.mainContainer}>
      <Stack className={styles.container}>
        <title>Payroll Processing</title>
        <Header title="Payroll Processing" normalBtn={{ label: "New Record", onClick: () => setOpenNew(true) }} />
        <Filter refreshClick={onRefresh} />
        <DataTable<PayrollProcessingItems>
          idAccessor="id"
          records={data && data.items}
          key="payrollProcessName"
          onRowClick={({ record }) => {
            setOpenView(true);
            setDatePosted(record.datePosted);
            setViewItems(record);
          }}
          isLoading={isFetching}
          sortStatus={sortStatus}
          onSortStatusChange={handleSortChange}
          columns={[
            { accessor: "documentNo", title: "Document No", sortable: true, render: (row) => row.documentNo },
            {
              accessor: "payrollProcessName",
              title: "Payroll Process Name",
              sortable: true,
              render: (row) => toTitleCase(row.timekeeping.cutOff.name),
            },
            { accessor: "tkProcess", title: "TK Process", render: (row) => row.timekeeping.documentNo },
            {
              accessor: "coverageDate",
              title: "Coverage Date",
              render: (row) =>
                AbbreviatedMonthDateRange(
                  row.timekeeping.cutOff.dateRange.dateFrom,
                  row.timekeeping.cutOff.dateRange.dateTo
                ),
            },
            {
              accessor: "payrollPeriod",
              title: "Payroll Period",
              render: (row) => row.timekeeping.cutOff.period.name,
            },
            { accessor: "payrollGroup", title: "Payroll Group", render: (row) => row.payrollGroup.name },
            {
              accessor: "payDate",
              title: "Pay Date",
              sortable: true,
              render: (row) => DateTimeUtils.getIsoDateWord(row.timekeeping.cutOff.datePayoutSchedule),
            },
            {
              accessor: "datePosted",
              title: "Date Posted",
              sortable: true,
              render: (row) => (row.isPosted === true ? DateTimeUtils.getIsoDateWord(row.datePosted) : ""),
            },
            {
              accessor: "docStatus",
              title: "Status",
              textAlign: "center",
              width: "150px",
              render: (row) => {
                return <StatusChip value={row.filingStatus.name} />;
              },
              sortable: true,
            },
          ]}
        />

        <Pagination
          total={data?.total!}
          pageSize={pageSize!}
          recordsLength={data?.items?.length!}
          currentPage={1}
          time={executionTime}
          onPageSizeChange={setPageSize}
          sortFilter={{}}
          storedFilters={{}}
        />

        <Modal />
      </Stack>
    </Stack>
  );
};

export default function PayrollProcessing() {
  return (
    <PayrollProcessingProvider>
      <PayrollProcessingContent />
    </PayrollProcessingProvider>
  );
}
