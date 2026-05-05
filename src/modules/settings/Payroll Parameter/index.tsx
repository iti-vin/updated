import { Stack } from "@mantine/core";
import { Filter, Header, Modal, Table } from "./components";

const index = () => {
  return (
    <Stack className="h-full p-4">
      <title>Payroll Parameter</title>
      <Stack className="bg-white h-full w-full p-8 rounded-lg">
        <Header label="Payroll Parameter" />
        <Filter />
        <Table />
        <Modal />
      </Stack>
    </Stack>
  );
};

export default index;
