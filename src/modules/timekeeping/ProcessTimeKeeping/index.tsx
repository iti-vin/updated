import { IconSquarePlus } from "@tabler/icons-react";
import { useProcessTkStore } from "./store";
import Header from "@/layout/main/container/header";
import { ModalNames } from "@shared/assets/enums/Modal";
import { Filter, Modal, Pagination, Table } from "./components";
import { useState } from "react";
import { DataTableSortStatus } from "mantine-datatable";
import { ProcessTkItems } from "./models/response";
import { Stack } from "@mantine/core";
import { ProcessTkProvider } from "./context";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import StatusChip from "@shared/ui/display/StatusChip";
import { useProcessTkQuery } from "./api/query";
import { VerificationBadge } from "./components/VerificationBadge";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { useCompanyByIdQuery } from "@shared/api/lookups/company";

const ProcessTkContent = () => {
  const [ascDesc, toggleAscDesc] = useState(true);
  const [sortBy, setSortBy] = useState("");
  const { setOpenDialog, setLoading, storedPage, storedFilters } = useProcessTkStore();
  const formattedFilters: Record<string, any> = {
    ...storedPage,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));

  const { data, isFetching, refetch, executionTime } = useProcessTkQuery({ storedFilters, sortFilter });

  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<ProcessTkItems>>({
    columnAccessor: sortBy,
    direction: ascDesc ? "asc" : "desc",
  });

  const handleSortChange = (status: DataTableSortStatus<ProcessTkItems>) => {
    setSortStatus(status);
    setSortBy(status.columnAccessor);
    toggleAscDesc(!ascDesc);
  };

  const onRefresh = async () => {
    setLoading(true);
    try {
      await refetch();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack className="h-full  p-6">
      <Stack className="h-full bg-white p-8 rounded-lg select-none overflow-hidden">
        <title>Process Timekeeing</title>
        <Header
          title="Process Timekeeping"
          normalBtn={{
            label: "New Record",
            onClick: () => setOpenDialog(ModalNames.NewRecord),
            icon: <IconSquarePlus size={25} stroke={2} />,
          }}
        />
        <Filter refreshClick={onRefresh} />
        <Table
          records={data && data.items}
          isLoading={isFetching}
          sortStatus={sortStatus}
          handleSortChange={handleSortChange}
          columns={[
            { accessor: "documentNo", title: "Document No", sortable: true, render: (row) => row.documentNo },
            {
              accessor: "dateTransaction",
              title: "Transaction Date",
              sortable: true,
              render: (row) => DateTimeUtils.getIsoDateWord(row.dateTransaction),
            },

            {
              accessor: "companyName",
              title: "Company Name",
              sortable: true,
              render: (row) => {
                const { data: company } = useCompanyByIdQuery(row.companyId);
                return company?.name.businessName;
              },
            },
            { accessor: "payrollGroup", title: "Payroll Group", render: (row) => row.payrollGroup.name },
            { accessor: "cutoffPeriod", title: "Cutoff Period Name", render: (row) => toTitleCase(row.cutOff.name) },
            {
              accessor: "coverageDate",
              title: "Coverage Date",
              render: (row) => row.cutOff.period.name,
            },
            {
              accessor: "paymentFrequency",
              title: "Payment Frequency",
              render: (row) => row.cutOff.paymentFrequency.name,
            },
            {
              accessor: "verificationStatus",
              title: "Verification Status",
              render: (row) => <VerificationBadge status={row.isPosted} />,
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
        {data && (
          <Pagination
            total={Math.ceil(data.total / data.pageSize)}
            pageSize={data.pageSize}
            recordsLength={data.total}
            currentPage={data.page}
            time={executionTime}
          />
        )}
        <Modal />
      </Stack>
    </Stack>
  );
};

export default function ProcessTimekeeping() {
  return (
    <ProcessTkProvider>
      <ProcessTkContent />
    </ProcessTkProvider>
  );
}
