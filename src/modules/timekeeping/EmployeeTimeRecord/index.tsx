import { Stack } from "@mantine/core";
import { Filter, Header, Modal, Table } from "./components";

export default function EmployeeTimeKeepingRecord() {
  return (
    <Stack className="h-full p-4">
      <title>Employee Time Record</title>
      <Stack className="bg-white h-full w-full p-8 rounded-lg">
        <Header label="Employee Time Record" />
        <Filter />
        <Table />
        <Modal />
      </Stack>
    </Stack>
  );
}
