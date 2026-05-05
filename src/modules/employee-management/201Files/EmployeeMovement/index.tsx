/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Header from "@/layout/main/container/header";
import { useEmployeeMovementStore } from "./store";
import { EmployeeMovementProvider } from "./context";
import { Filter, DataTable, Pagination, NewRecord, ViewRecord, SaveRecord, SuccessRecord } from "./components";
import { FullContainer } from "@shared/ui/container";
import { useEmployeeMovement } from "./components/hooks/useQuery";
import { convertNegativeToZero } from "@shared/utils/sharedUtils";
import { DataTableSortStatus } from "mantine-datatable";
import { EmployeeMovementItems } from "./components/hooks/types";
import { useState } from "react";

const EmployeeMovementContent = () => {
  const title = "Employee Movement";
  const { openModal, setOpenModal, storedFilters, storedPage } = useEmployeeMovementStore();
  const [sortBy, setSortBy] = useState("");
  const [ascDesc, toggleAscDesc] = useState(true);
  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<EmployeeMovementItems>>({
    columnAccessor: sortBy,
    direction: ascDesc ? "asc" : "desc",
  });

  const handleSortChange = (status: DataTableSortStatus<EmployeeMovementItems>) => {
    setSortStatus(status);
    setSortBy(status.columnAccessor);
    toggleAscDesc(!ascDesc);
  };
  const formattedFilters: Record<string, any> = {
    ...storedPage,
    PageSize: storedPage.PageSize ?? 15,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));

  const { data, isLoading, isFetching, refetch, executionTime } = useEmployeeMovement({
    searchFilters: storedFilters,
    sortFilters: sortFilter,
  });

  return (
    <FullContainer title={title} loading={false}>
      <Header title={title} normalBtn={{ label: "New Record", onClick: () => setOpenModal("NewRecord") }} />
      <Filter refreshClick={() => refetch()} />
      <DataTable
        data={data}
        isLoading={isLoading}
        isFetching={isFetching}
        onClickRow={() => setOpenModal("ViewRecord")}
        sortStatus={sortStatus}
        handleSortChange={handleSortChange}
      />
      <Pagination
        recordsLength={data?.total!}
        pageSize={data?.pageSize!}
        time={executionTime}
        currentPage={data?.page!}
        pageCount={data?.pageCount!}
        startNumber={convertNegativeToZero(data?.items!.length >= 1 ? (data?.page! - 1) * data?.pageSize! + 1 : 0)}
        lastNumber={Math.min(data?.page! * data?.pageSize!, data?.total!)}
      />

      <SuccessRecord
        title="Successfully Saved!"
        message={`The Employee Movement for 5 employees has been successfully saved. Records have been updated.`}
        opened={openModal === "SuccessRecord"}
        onClose={() => setOpenModal("")}
      />
      <SaveRecord opened={openModal === "SaveRecord"} onClose={() => setOpenModal("")} />
      <NewRecord opened={openModal === "NewRecord"} onClose={() => setOpenModal("")} />
      <ViewRecord opened={openModal === "ViewRecord"} onClose={() => setOpenModal("")} />
    </FullContainer>
  );
};

export default function EmployeeMovement() {
  return (
    <EmployeeMovementProvider>
      <EmployeeMovementContent />
    </EmployeeMovementProvider>
  );
}
