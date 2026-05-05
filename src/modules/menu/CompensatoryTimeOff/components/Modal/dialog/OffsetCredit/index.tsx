import { Box, Checkbox, Flex, ModalProps, ScrollArea, Stack, Table, Text, Tooltip } from "@mantine/core";

import { Button, Modal, Select, TextInput } from "@shared/components";
import { IconReload } from "@tabler/icons-react";
import { SearchIcon } from "lucide-react";

export default function OffsetCredit({ opened, onClose }: ModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      header="Offset Credits"
      size="md"
      footer={
        <>
          <Button variant="outlineBlue" onClick={onClose}>
            CLOSE
          </Button>
          <Button variant="gradient" onClick={onClose}>
            SELECT
          </Button>
        </>
      }>
      <ScrollArea h={350}>
        <Stack>
          <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10}>
            <Box className="border border-[#ced4da] px-4 rounded-md w-full flex flex-row items-center">
              <Text className="min-w-fit text-[#969696] text-sm mt-1 ">Serch By:</Text>
              <Select className="inline-flex w-full" variant="outline" size="md" placeholder="Code" data={["Code", "Date", "Schedule", "OT In", "OT Out"]} />
            </Box>

            <TextInput className="w-full" size="md" defaultValue="Search" leftSection={<SearchIcon />} onChange={() => {}} />

            <Tooltip label="Refresh">
              <Box className="p-1 border rounded-md hover:scale-95">
                <IconReload color="#969696" className="h-8 w-8" />
              </Box>
            </Tooltip>
          </Flex>
          <Box className="border border-[#bebebe] rounded-md overflow-hidden">
            <Table>
              <Table.Thead>
                <Table.Tr className="bg-[#eeeeee]">
                  <Table.Td>
                    <Checkbox />
                  </Table.Td>
                  <Table.Th>Employee Code</Table.Th>
                  <Table.Th>Expiry </Table.Th>
                  <Table.Th>Used </Table.Th>
                  <Table.Th>Current</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                <Table.Tr>
                  <Table.Td>
                    <Checkbox />
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">ITI-001</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">1 day</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">0.5</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">1.5</span>
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    <Checkbox />
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">ITI-001</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">1 day</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">0.5</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">1.5</span>
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    <Checkbox />
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">ITI-001</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">1 day</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">0.5</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">1.5</span>
                  </Table.Td>
                </Table.Tr>
              </Table.Tbody>
            </Table>

            {/* <Table
          records={[{ employeeCode: "5525", employeeName: "Cruz, Yna" }]}
          columns={[
            { accessor: "employeeCode", title: "Employeee Code" },
            { accessor: "employeeName", title: "Employee Name" },
          ]}
        /> */}
          </Box>
          <Text className="text-[#ced4da] text-sm">Note: The offset credit that will be expired soon will be prioritized for use in the application</Text>
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
