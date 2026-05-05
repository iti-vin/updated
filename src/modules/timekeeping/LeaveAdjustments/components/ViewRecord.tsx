import { cn } from "@/lib/utils";
import {
  Flex,
  Group,
  ModalProps,
  Pagination,
  Stack,
  Tabs,
  Text,
  Button as MantineButton,
  Popover,
} from "@mantine/core";
import { useLeaveParameters } from "@shared/api/lookups";
import { Employee } from "@shared/api/lookups/employee";
import { SelectionMode } from "@shared/assets/enums/Modal";
import { statusColors } from "@shared/assets/types/Global";
import { DataTable, Modal, NumberInput, Select, TextArea, TextInput, Button } from "@shared/components";
import { upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import EmployeeList from "@shared/modules/EmployeeList";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useGlobalStore } from "@shared/store";
import {
  IconCaretDownFilled,
  IconCaretRightFilled,
  IconChevronDown,
  IconCircleCheck,
  IconCircleX,
  IconDatabaseOff,
  IconSearch,
  IconSquarePlus,
  IconTrash,
} from "@tabler/icons-react";
import { useState } from "react";

interface ViewRecordProps extends ModalProps {
  status?: string;
}

interface LeaveRecord {
  id: number;
  LeaveType?: string;
  Current?: number;
  adjusmentQuantity?: number;
  newQuantity?: number;
  Particulars?: string;
  isAddButton?: boolean;
}

export default function ViewRecord(props: ViewRecordProps) {
  const statusInfo = statusColors.find((item) => item.status === props.status) || {
    status: "Unknown",
    color: "gray",
  };

  // const newForm = useForm({ mode: "uncontrolled", initialValues: { Reason: "" } });

  const [expandedEmployeeIds, setExpandedEmployeeIds] = useState<number[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<Record<number, number[]>>({});

  const [opened, setOpened] = useState(false);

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
      header={`Leave Adjustment:     Document No`}
      size="lg"
      opened={props.opened}
      onClose={props.onClose}
      //   isLoading={isFetching}
      //   onLoading={refetch}
      footer={
        props.status === "Filed" ? (
          <Stack className="flex flex-row justify-center md:justify-between gap-[1px]">
            <MantineButton
              onClick={props.onClose}
              className="border-none text-white custom-gradient h-[45px] rounded-l-md"
              children="Save Record"
              radius={0}
            />

            <Popover opened={opened} onChange={setOpened} position="top" offset={{ mainAxis: 4, crossAxis: -75 }}>
              <Popover.Target>
                <div className="border-none cursor-pointer text-white flex flex-row items-center px-3 bg-[#ed8028] h-[45px] rounded-r-md">
                  <IconCaretDownFilled size={20} className="text-center" onClick={() => setOpened((o) => !o)} />
                </div>
              </Popover.Target>

              <Popover.Dropdown p={5}>
                <Flex direction={"column"} gap={5} p={0}>
                  <MantineButton
                    leftSection={<IconCircleCheck size={25} className="text-center" />}
                    className="border-none text-[#6d6d6d] bg-white hover:text-[#6d6d6d] hover:bg-gray-200 text-[15px]"
                    children="Approve Record"
                    radius={0}
                  />
                  <MantineButton
                    leftSection={<IconCircleX size={25} className="text-center" />}
                    className="border-none w-full text-[#6d6d6d] bg-white hover:text-[#6d6d6d] hover:bg-gray-200 text-[15px]"
                    children="Cancel Record"
                    radius={0}
                  />
                </Flex>
              </Popover.Dropdown>
            </Popover>
          </Stack>
        ) : null
      }>
      <Stack className="flex flex-col gap-0 w-full h-full p-0" style={{ color: "#6D6D6D" }}>
        <Tabs variant="pills" defaultValue="overview" className="h-full">
          <Tabs.List className="h-[5%]">
            <Tabs.Tab value="overview" className="btn-view" children="Overview" />
            {props.status !== "Cancelled" && (
              <Tabs.Tab value="employee" className="btn-view" children="Employee List" />
            )}
          </Tabs.List>
          <Tabs.Panel value="overview" className="h-[95%] p-4">
            <div className="flex flex-col md:flex-row gap-6 h-full">
              <div className="w-full md:w-1/2 flex flex-col gap-2 border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-full items-start justify-between">
                <Text
                  style={{ color: "#6d6d6d" }}
                  fz={{ base: 15, sm: 16, md: 17 }}
                  className="font-bold text-center md:text-start">
                  General Information
                </Text>

                <Stack className="flex flex-col gap-2 w-full h-full">
                  <TextInput
                    label="Reference No"
                    placeholder="Enter reference no."
                    size={"sm"}
                    onChange={() => {}}
                    radius={8}
                    disabled={props.status !== "Filed"}
                  />
                  <TextArea
                    code="reason"
                    size={"sm"}
                    id="reason"
                    label="Reason"
                    rows={5}
                    required
                    disabled={props.status !== "Filed"}
                  />
                </Stack>
              </div>

              <div className="w-full md:w-1/2 flex flex-col gap-2 border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-full items-start justify-between">
                <Text
                  style={{ color: "#6d6d6d" }}
                  fz={{ base: 15, sm: 16, md: 17 }}
                  className="font-bold text-center md:text-start">
                  Detailed Information
                </Text>

                <Stack className="flex flex-col gap-2 w-full h-full">
                  <Flex className="gap-[3px]" direction={"column"}>
                    <Text className="text[#6D6D6D] text-base font-medium ">Status</Text>
                    <Text
                      size="md"
                      bg={statusInfo.color}
                      className="text-sm lg:text-[15px] text-white px-4 gap-1 rounded-md py-[8px]"
                      children={props.status}
                      fw={100}
                    />
                  </Flex>
                  <Flex gap={10}>
                    <TextInput
                      label="Document No"
                      placeholder="TH0123123477"
                      size={"sm"}
                      onChange={() => {}}
                      radius={8}
                      disabled
                    />
                    <TextInput
                      label="Transaction Date"
                      placeholder="July 30, 2025"
                      size={"sm"}
                      onChange={() => {}}
                      radius={8}
                      disabled
                    />
                  </Flex>
                  <TextInput
                    label="Approved Date"
                    placeholder="July 31, 2025"
                    size={"sm"}
                    onChange={() => {}}
                    radius={8}
                    disabled
                  />
                </Stack>
              </div>
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="employee" className="h-[95%] p-4">
            <Stack className="w-full border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-full gap-3">
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start"
                children="Employee List"
              />
              <Flex justify="space-between" align="center">
                <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10} className="h-14">
                  <Stack
                    className="border-[#A8A8A8] flex flex-row items-center justify-between pl-4"
                    style={{ border: "1px solid #A8A8A8", borderRadius: 10 }}>
                    <Text size="sm" className="w-2/5" fw={200} c={"#6d6d6d"}>
                      Search By:
                    </Text>
                    <Select
                      variant="outline"
                      size="md"
                      radius={8}
                      // value={filterType}
                      // onChange={(val) => setFilterType(val!)}
                      data={["Code", "Name"]}
                      rightSection={<IconChevronDown color="#6d6d6d" size={18} />}
                      className="w-full"
                    />
                  </Stack>
                  <TextInput
                    size="md"
                    placeholder="Search"
                    // value={searchValue}
                    // onChange={(e) => setSearchValue(e.currentTarget.value)}
                    radius={8}
                    className="w-1/2"
                    leftSection={<IconSearch color="#6d6d6d" size={18} stroke={2} />}
                    styles={{ input: { border: "1px solid #A8A8A8", fontWeight: 500, fontFamily: "Poppins" } }}
                  />
                </Flex>
                {props.status === "Filed" && (
                  <Button
                    size="xs"
                    variant="blue"
                    leftSection={<IconSquarePlus size={18} />}
                    children="Add Employee"
                    onClick={() => setOpenEmployeeList(true)}
                  />
                )}
                <EmployeeList
                  selectionMode={SelectionMode.Multiple}
                  onSelect={onHandleSelect}
                  selectedRecords={selectedRecords}
                  setSelectedRecords={setSelectedRecords!}
                />
              </Flex>

              <DataTable
                key={"id"}
                idAccessor={"id"}
                highlightOnHover={true}
                rootClassName="rounded-md border-2"
                headerClassName="bg-gray-100"
                noRecordsText="No employee Selected"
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
                          {props.status === "Filed" && (
                            <IconTrash
                              color="#6d6d6d"
                              className="cursor-pointer"
                              size={18}
                              onClick={() => onHandleRemove(id)}
                            />
                          )}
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
                      mappedRecords.length < data?.total!
                        ? [...mappedRecords, { id: -1, isAddButton: true }]
                        : mappedRecords;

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
                                props.status === "Filed" && (
                                  <Button
                                    size="xs"
                                    variant="outline"
                                    w={150}
                                    leftSection={<IconSquarePlus size={20} stroke={2} />}
                                    className="text-[#559cda]"
                                    onClick={() => handleAdd(empId)}>
                                    Add Leave Type
                                  </Button>
                                )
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
          </Tabs.Panel>
        </Tabs>
      </Stack>
    </Modal>
  );
}
