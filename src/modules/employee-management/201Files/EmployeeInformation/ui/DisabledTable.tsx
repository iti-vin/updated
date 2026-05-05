import { Paper, Stack, Table, Text } from "@mantine/core";
import React from "react";

export type Column = {
  key: string;
  title: string;
  width?: number | string;
  render?: (value: any, record: any) => React.ReactNode;
};

interface DisabledTableProps {
  columns: Column[];
  records: Record<string, any>[];
  rowKey?: string;
}

export function DisabledTable({ columns, records, rowKey = "id" }: DisabledTableProps) {
  return (
    <Stack justify="space-evenly" className="h-full py-5">
      <Paper withBorder radius="md" className="border-[#cccccc]">
        <Table
          verticalSpacing="xs"
          horizontalSpacing="lg"
          styles={{
            th: { borderBottom: "0px solid #cccccc" },
            td: { borderTop: "2px solid #cccccc" },
          }}>
          <Table.Thead className="bg-[#eeeeee]">
            <Table.Tr>
              {columns.map((col) => (
                <Table.Th key={col.key} style={{ width: col.width }}>
                  <Text size="sm" fw={700} c="dimmed">
                    {col.title}
                  </Text>
                </Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody className="bg-[#eeeeee]">
            {records.map((record, index) => (
              <Table.Tr key={record[rowKey] ?? index}>
                {columns.map((col) => {
                  const value = record[col.key];

                  return (
                    <Table.Td key={col.key}>
                      <Text size="sm" c="dimmed">
                        {col.render ? col.render(value, record) : (value ?? "-")}
                      </Text>
                    </Table.Td>
                  );
                })}
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>
    </Stack>
  );
}
