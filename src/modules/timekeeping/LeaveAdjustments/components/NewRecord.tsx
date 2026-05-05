import { cn } from "@/lib/utils";
import { Divider, Flex, Group, ModalProps, Pagination, Stack, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useLeaveParameters } from "@shared/api/lookups";
import { Employee } from "@shared/api/lookups/employee";
import { SelectionMode } from "@shared/assets/enums/Modal";
import { Button, DataTable, Modal, Select, TextArea, TextInput, NumberInput } from "@shared/components";
import { upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import EmployeeList from "@shared/modules/EmployeeList";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useGlobalStore } from "@shared/store";
import ModalFooterButton from "@shared/ui/modals/footer";
import { IconCaretRightFilled, IconDatabaseOff, IconSquarePlus, IconTrash } from "@tabler/icons-react";
import { useState } from "react";

interface NewRecordProps extends ModalProps {}

interface LeaveRecord {
  id: number;
  LeaveType?: string;
  Current?: number;
  adjusmentQuantity?: number;
  newQuantity?: number;
  Particulars?: string;
  isAddButton?: boolean;
}

export default function NewRecord({ opened, onClose }: NewRecordProps) {
  const newForm = useForm({ mode: "uncontrolled", initialValues: { Reason: "" } });
  const [expandedEmployeeIds, setExpandedEmployeeIds] = useState<number[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<Record<number, number[]>>({});

  const { employees, setEmployees, selectedRecords, setSelectedRecords } = useEmployeeListStore();
  const { setOpenEmployeeList } = useGlobalStore();
  const onHandleSelect = (values: Employee[]) => {
    setEmployees(values);
    setOpenEmployeeList(false);
  };

  const onHandleRemove = (id: number) => {
    const filtered = employees.filter((emp) => emp.id !== id);
    setEmployees(filtered);
    setSelectedRecords(filtered);
  };

  const { data } = useLeaveParameters();

  const handleAdd = (employeeId: number) => {
    setLeaveTypes((prev) => {
      const current = prev[employeeId] || [];
      return { ...prev, [employeeId]: [...current, current.length + 1] };
    });
  };

  const handleDelete = (employeeId: number, rowId: number) => {
    setLeaveTypes((prev) => {
      const current = prev[employeeId] || [];
      return { ...prev, [employeeId]: current.filter((id) => id !== rowId) };
    });
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="xl"
      header="New Leave Adjustment"
      formProps={{ onSubmit: newForm.onSubmit((values) => console.log(values)) }}
      footer={<ModalFooterButton handleClose={() => {}} labelSubmit="SAVE" />}>
      <Stack className="flex flex-col w-full h-full justify-between" style={{ color: "#6D6D6D" }} pos="relative">
        <TextInput
          code="cto"
          radius={8}
          size="sm"
          label="Reference Number"
          placeholder="Enter Reference Number"
          className="w-full"
          max={14}
          classNames={{ input: "poppins" }}
          styles={{ label: { color: "#6d6d6d" } }}
        />
        <TextArea
          label="Reason"
          withAsterisk
          rows={3}
          size="sm"
          key={newForm.key("Reason")}
          {...newForm.getInputProps("Reason")}
        />
        <Divider mt={20} h={5} />
        <Flex justify="space-between" align="center">
          <Text fz={16} fw={600} c="#6d6d6d" children="Employee List" />
          <Button
            size="xs"
            variant="blue"
            leftSection={<IconSquarePlus size={18} />}
            children="Add Employee"
            onClick={() => setOpenEmployeeList(true)}
          />
        </Flex>
        <EmployeeList
          selectionMode={SelectionMode.Multiple}
          onSelect={onHandleSelect}
          selectedRecords={selectedRecords}
          setSelectedRecords={setSelectedRecords!}
        />
        <DataTable
          key={"id"}
          idAccessor={"id"}
          rootClassName="rounded-md border-2"
          headerClassName="bg-gray-100"
          noRecordsText="No employee Selected"
          highlightOnHover={true}
          noRecordsIcon={<IconDatabaseOff size={70} className="bg-gray-200 p-2 rounded-full" />}
          columns={[
            {
              accessor: "name",
              title: "Employee Code-Name",
              titleClassName: "font-[500] text-md",
              render: ({ id, code, name }) => {
                const isExpanded = expandedEmployeeIds.includes(id);
                return (
                  <Flex className="items-center gap-2">
                    <IconCaretRightFilled
                      size={16}
                      className={cn("transition-transform duration-200", {
                        "rotate-90": isExpanded,
                      })}
                    />
                    <span>
                      {code} - {upperCaseToCapitalize(name)}
                    </span>
                  </Flex>
                );
              },
            },
            {
              accessor: "id",
              title: "Action",
              textAlign: "center",
              render: ({ id }) => {
                return (
                  <div className="items-center justify-center flex">
                    <IconTrash
                      color="#6d6d6d"
                      className="cursor-pointer"
                      size={18}
                      onClick={() => onHandleRemove(id)}
                    />
                  </div>
                );
              },
            },
          ]}
          records={employees.filter((emp) => emp.id !== 0 && emp.code && emp.name)}
          rowExpansion={{
            allowMultiple: true,
            expanded: { recordIds: expandedEmployeeIds, onRecordIdsChange: setExpandedEmployeeIds },
            content: ({ record }) => {
              const empId = record.id;

              const mappedRecords: LeaveRecord[] = (leaveTypes[empId] || []).map((id) => ({
                id,
                LeaveType: `Type ${id}`,
                Current: 0,
                adjusmentQuantity: 0,
                newQuantity: 0,
                Particulars: "",
              }));

              const displayRecords =
                mappedRecords.length < data?.total! ? [...mappedRecords, { id: -1, isAddButton: true }] : mappedRecords;

              return (
                <DataTable
                  records={displayRecords}
                  headerClassName="bg-gray-100 text-xs"
                  columns={[
                    {
                      accessor: "LeaveType",
                      title: "Leave Type",
                      titleClassName: "font-[550] text-sm",
                      cellsClassName: "p-0",
                      width: "180px",
                      render: (record) =>
                        record.isAddButton ? (
                          <Button
                            size="xs"
                            variant="outline"
                            w={150}
                            leftSection={<IconSquarePlus size={20} stroke={2} />}
                            className="text-[#559cda]"
                            onClick={() => handleAdd(empId)}>
                            Add Leave Type
                          </Button>
                        ) : (
                          <Select
                            size="sm"
                            radius="md"
                            data={
                              data?.items.map((item) => ({
                                value: item.id.toString(),
                                label: upperCaseToCapitalize(item.name),
                              }))!
                            }
                            className="w-[100%]"
                          />
                        ),
                    },
                    { accessor: "Current", title: "Current Quantity", titleClassName: "font-[550] text-sm" },
                    {
                      accessor: "adjusmentQuantity",
                      title: "Adjustment Quantity",
                      titleClassName: "font-[550] text-sm",
                      cellsClassName: "p-0",
                      width: "180px",
                      render: ({ isAddButton }) =>
                        !isAddButton && (
                          <Stack className="w-[100%] h-full flex flex-row items-center justify-between  p-0 gap-0">
                            <Select
                              size="sm"
                              variant="unstyled"
                              data={[
                                { value: "+ Add", label: "+" },
                                { value: "- Deduct", label: "-" },
                              ]}
                              className="w-[30%] pl-2 bg-white border-l-[1px] border-y-[1px] rounded-l-md"
                              classNames={{ dropdown: "min-w-[120px] w-[140px]", options: "truncate" }}
                            />
                            <NumberInput
                              variant="unstyled"
                              size="sm"
                              className="w-[70%] bg-white border-[1px] rounded-r-md"
                            />
                          </Stack>
                        ),
                    },
                    { accessor: "newQuantity", title: "New Quantity", titleClassName: "font-[550] text-sm" },
                    { accessor: "Particulars", title: "Particulars", titleClassName: "font-[550] text-sm" },
                    {
                      accessor: "Action",
                      title: "Action",
                      textAlign: "center",
                      titleClassName: "font-[550] text-sm",
                      render: ({ id, isAddButton }) => {
                        return (
                          <div className="flex items-center justify-center">
                            {!isAddButton && (
                              <IconTrash
                                color="#6d6d6d"
                                size={18}
                                onClick={() => handleDelete(empId, id)}
                                className="cursor-pointer hover:text-red-500"
                              />
                            )}
                          </div>
                        );
                      },
                    },
                  ]}
                />
              );
            },
          }}
        />
        <Group justify={"space-between"} align="center">
          <Flex>
            <Text size="sm" className="text-gray-500">
              Showing{" "}
              <select
                className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
                value={10}
                onChange={(e) => console.log(e)}>
                <option value="10">10</option>
                <option value="20">50</option>
                <option value={100}>All</option>
              </select>{" "}
              data out of 10 entries found in 1.00 seconds
            </Text>
          </Flex>
          <Pagination onChange={() => {}} total={10} size="sm" value={1} />
        </Group>
      </Stack>
    </Modal>
  );
}
