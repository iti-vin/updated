import { Table } from "@mantine/core";

export const DetailsField = ({ data }: { data: { label: string; value: string }[] }) => (
  <Table variant="vertical" layout="fixed">
    <Table.Tbody>
      {data.map((row, idx) => (
        <Table.Tr key={idx} className="border-none">
          <Table.Td className="bg-white font-semibold text-[15px]  px-0 py-1">{row.label}</Table.Td>
          <Table.Td className="font-normal text-[15px] px-0 py-1">{row.value}</Table.Td>
        </Table.Tr>
      ))}
    </Table.Tbody>
  </Table>
);
