import { Stack } from "@mantine/core";
import { Filter, Header, Modal, Pagination, Table } from "./components";
import { UserFormProvider } from "./context";
import { useGetAllUser } from "./services/query";
import { DataTableSortStatus } from "mantine-datatable";
import { UserItems } from "./models/response/users";
import { useState } from "react";
import { useUserStore } from "./store/store";

const UserContent = () => {
  const { storedFilters, storedPage } = useUserStore();
  const [sortBy, setSortBy] = useState("");
  const [ascDesc, toggleAscDesc] = useState(true);
  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<UserItems>>({
    columnAccessor: sortBy,
    direction: ascDesc ? "asc" : "desc",
  });

  const handleSortChange = (status: DataTableSortStatus<UserItems>) => {
    setSortStatus(status);
    setSortBy(status.columnAccessor);
    toggleAscDesc(!ascDesc);
  };

  const formattedFilters: Record<string, any> = {
    ...storedPage,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));

  const { data, executionTime, isFetching, refetch } = useGetAllUser({
    searchFilters: storedFilters,
    sortFilters: sortFilter,
  });

  return (
    <Stack className="h-full p-4">
      <title>Users</title>
      <Stack className="bg-white h-full w-full p-8 rounded-lg">
        <Header label="Users" />
        <Filter refreshClick={refetch} />
        <Table data={data!} sortStatus={sortStatus} handleSortChange={handleSortChange} isFetching={isFetching} />
        <Pagination
          total={Math.ceil(data?.total! / data?.pageSize!)}
          pageSize={storedPage.PageSize}
          currentPage={data?.page!}
          recordsLength={data?.total!}
          time={executionTime}
        />
        <Modal />
      </Stack>
    </Stack>
  );
};

export default function User() {
  return (
    <UserFormProvider>
      <UserContent />
    </UserFormProvider>
  );
}
