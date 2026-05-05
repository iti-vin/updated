import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";
import { Box, Checkbox, Flex, ModalProps, ScrollArea, Stack, Table, Text, Tooltip } from "@mantine/core";

import { Button, Modal, Select, TextInput } from "@shared/components";
import { IconReload } from "@tabler/icons-react";
import { SearchIcon } from "lucide-react";

export default function EmployeeList({ opened, onClose }: ModalProps) {
  const { setOpenDialog } = useCTOStore();
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      header="Employee List"
      size="md"
      footer={
        <>
          <Button variant="outlineBlue" onClick={() => setOpenDialog("FileOnBehalf")}>
            CLOSE
          </Button>
          <Button variant="gradient" onClick={() => setOpenDialog("FileOnBehalf")}>
            SELECT
          </Button>
        </>
      }>
      <ScrollArea h={350}>
        <Stack>
          <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10}>
            <Box className="border border-[#ced4da] px-4 rounded-md w-full flex flex-row items-center">
              <Text className="min-w-fit text-[#969696] text-sm mt-1 ">Serch By:</Text>
              <Select
                className="inline-flex w-full"
                variant="outline"
                size="md"
                placeholder="Code"
                data={["Code", "Date", "Schedule", "OT In", "OT Out"]}
              />
            </Box>

            <TextInput
              className="w-full"
              size="md"
              defaultValue="Search"
              leftSection={<SearchIcon />}
              onChange={() => {}}
            />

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
                  <Table.Th>Employee Name</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                <Table.Tr>
                  <Table.Td>
                    <Checkbox />
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">545454</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">Cruz, Yna</span>
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    <Checkbox />
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">545454</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">Cruz, Yna</span>
                  </Table.Td>
                </Table.Tr>
                <Table.Tr>
                  <Table.Td>
                    <Checkbox />
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">545454</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">Cruz, Yna</span>
                  </Table.Td>
                </Table.Tr>

                <Table.Tr>
                  <Table.Td>
                    <Checkbox />
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">545454</span>
                  </Table.Td>
                  <Table.Td>
                    <span className="text-[#bfbfbf]">Cruz, Yna</span>
                  </Table.Td>
                </Table.Tr>
              </Table.Tbody>
            </Table>
          </Box>
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
