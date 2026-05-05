import { Stack } from "@mantine/core";
import { Filter, Header, Modal, Table } from "./components";

const index = () => {
  return (
    <Stack className="h-full p-4">
      <title>13th Month Processing</title>
      <Stack className="bg-white h-full w-full p-8 rounded-lg">
        <Header label="13th Month Processing" />
        <Filter />
        <Table />
        <Modal />
      </Stack>
    </Stack>
  );
};

export default index;
