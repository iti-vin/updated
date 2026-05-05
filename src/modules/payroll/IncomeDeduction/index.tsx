import { Stack } from "@mantine/core";
import { Filter, Header, Table } from "./components";
import { Modal } from "./components/Modal";

export default function IncomeDeduction() {
  return (
    <Stack className="h-full p-4">
      <title>Income Deduction</title>
      <Stack className="bg-white h-full w-full p-8 rounded-lg">
        <Header label="Income Deduction" />
        <Filter />
        <Table />
        <Modal />
      </Stack>
    </Stack>
  );
}
