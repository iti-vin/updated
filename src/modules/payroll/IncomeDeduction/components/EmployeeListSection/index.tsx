import { Box, Flex, Stack, Text, TextInput } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { Button, DataTable, NumberInput, Select } from "@shared/components";
import EmployeeList from "@shared/modules/EmployeeList";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import {
  IconCaretDownFilled,
  IconSearch,
  IconSquarePlus,
  IconDatabaseOff,
  IconCaretRightFilled,
  IconTrash,
} from "@tabler/icons-react";
import { useState } from "react";
import { useGlobalStore } from "@shared/store";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { cn } from "@/lib/utils";
import { TextField } from "../ui/TextField";
import PayrollListModal from "@shared/modules/PayrollListModal";
import { usePayrollListStore } from "@shared/modules/store/PayrollListStore";
import { SelectionMode } from "@shared/assets/enums/Modal";
import { PayrollItems } from "@shared/api/lookups/payroll";

interface PayrollRow {
  id: number;
  payrollItem?: string;
  description?: string;
  amount?: number;
  remarks?: string;
  isAddButton?: boolean;
}

export function EmployeeListSection() {
  const [filterType, setFilterType] = useState("Code");
  const [searchValue, setSearchValue] = useState("");
  const [activeEmployeeId, setActiveEmployeeId] = useState<number | null>(null);

  const { setOpenEmployeeList, setOpenPayrollList } = useGlobalStore();
  const { employeePayrolls, removeEmployeePayroll, setEmployeePayrolls } = usePayrollListStore();
  const { employees, setEmployees, selectedRecords, setSelectedRecords } = useEmployeeListStore();

  const onHandleSelect = (values: Employee[]) => {
    setEmployees(values);
    setOpenEmployeeList(false);
  };

  const onHandleRemove = (id: number) => {
    const filtered = employees.filter((emp) => emp.id !== id);
    setEmployees(filtered);
    setSelectedRecords(filtered);
  };

  const handleAdd = (employeeId: number) => {
    setActiveEmployeeId(employeeId);
    setOpenPayrollList(true);
  };

  const onHandleSelectPayroll = (values: PayrollItems[]) => {
    if (!activeEmployeeId) return;
    setEmployeePayrolls(activeEmployeeId, values);
    setOpenPayrollList(false);
    setActiveEmployeeId(null);
  };

  const handleDelete = (employeeId: number, payrollId: number) => {
    removeEmployeePayroll(employeeId, payrollId);
  };

  const [expandedEmployeeIds, setExpandedEmployeeIds] = useState<number[]>([]);

  return (
    <Stack className="gap-3">
      <Text children="Employee List" className="text-[#6D6D6D] font-semibold text-lg" />

      <Flex className="items-center justify-between">
        <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10}>
          <Stack
            className="border-[#A8A8A8] flex flex-row items-center justify-between pl-4"
            style={{ border: "1px solid #A8A8A8", borderRadius: 10 }}>
            <Text
              children="Search by:"
              size="sm"
              className="w-1/4 poppins text-sm whitespace-nowrap"
              fw={200}
              color="#969696"
            />

            <Select
              variant="outline"
              size="md"
              radius={8}
              value={filterType}
              onChange={(val) => setFilterType(val!)}
              data={["Code", "Name"]}
              rightSection={<IconCaretDownFilled color="#6d6d6d" size={18} />}
              className="w-3/4"
              styles={{
                input: {
                  fontWeight: 500,
                  fontSize: "14px",
                  fontFamily: "Poppins",
                  border: "none",
                  color: "#6D6D6D",
                },
              }}
            />
          </Stack>
          <TextInput
            variant="outline"
            size="md"
            value={searchValue}
            onChange={(e) => setSearchValue(e.currentTarget.value)}
            radius={8}
            className="w-1/2"
            styles={{
              input: {
                border: "1px solid #A8A8A8",
                fontWeight: 500,
                fontSize: "14px",
                fontFamily: "Poppins",
                color: "#6D6D6D",
              },
            }}
            leftSection={<IconSearch color="#6d6d6d" size={18} />}
            placeholder="Search..."
          />
        </Flex>

        <Button
          children="Add Employee"
          variant="blue"
          size="sm"
          leftSection={<IconSquarePlus />}
          onClick={() => setOpenEmployeeList(true)}
        />
      </Flex>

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
                    {code} - {toTitleCase(name)}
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
                  <IconTrash color="#6d6d6d" className="cursor-pointer" size={18} onClick={() => onHandleRemove(id)} />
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

            const employeePayrollRecords = employeePayrolls[empId] || [];

            const displayRecords: PayrollRow[] = [
              ...employeePayrollRecords.map((p) => ({
                id: p.id,
                payrollItem: p.name,
                description: p.description ?? "",
              })),
              { id: -1, isAddButton: true },
            ];

            return (
              <DataTable
                records={displayRecords}
                headerClassName="bg-gray-100 text-xs"
                columns={[
                  {
                    accessor: "code",
                    title: "Payroll Item Code",
                    titleClassName: "font-[550] text-sm",
                    cellsClassName: "p-2",
                    width: "180px",
                    render: (record) =>
                      record.isAddButton ? (
                        <Button
                          children="Add Payroll Item"
                          size="xs"
                          variant="outline"
                          w={150}
                          leftSection={<IconSquarePlus size={20} stroke={2} />}
                          className="text-[#559cda]"
                          onClick={() => handleAdd(empId)}
                        />
                      ) : (
                        <Text className="text-[#6D6D6D] font-medium text-sm poppins">
                          {toTitleCase(record.payrollItem || "no information")}
                        </Text>
                      ),
                  },
                  {
                    accessor: "description",
                    title: "Description",
                    titleClassName: "font-[550] text-sm",
                    render: (record) => {
                      return !record.isAddButton && <TextField placeholder="Enter description..." />;
                    },
                  },
                  {
                    accessor: "amount",
                    title: "Amount",
                    titleClassName: "font-[550] text-sm",
                    cellsClassName: "p-0",
                    width: "180px",
                    render: (record) => {
                      return (
                        !record.isAddButton && (
                          <Flex>
                            <Box className="w-2/3 h-fit">
                              <Select
                                defaultValue="add"
                                data={[
                                  { label: "+", value: "add" },
                                  { label: "-", value: "minus" },
                                ]}
                                styles={{
                                  input: {
                                    fontSize: "20px",
                                    fontWeight: 800,
                                    color: "#6D6D6D",
                                    "&::placeholder": {
                                      fontSize: "14px",
                                    },
                                  },
                                }}
                              />
                            </Box>
                            <NumberInput
                              placeholder="Enter amount..."
                              styles={{
                                input: {
                                  fontFamily: "Poppins",
                                  fontSize: "14px",
                                  fontWeight: 500,
                                  color: "#6D6D6D",
                                  "&::placeholder": {
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    fontFamily: "Poppins",
                                  },
                                },
                              }}
                            />
                          </Flex>
                        )
                      );
                    },
                  },
                  {
                    accessor: "remarks",
                    title: "Remarks",
                    titleClassName: "font-[550] text-sm",
                    render: (record) => {
                      return !record.isAddButton && <TextField placeholder="Enter description..." />;
                    },
                  },
                  {
                    accessor: "Action",
                    title: "Action",
                    textAlign: "center",
                    titleClassName: "font-[550] text-sm",
                    render: (record) => {
                      return (
                        <div className="flex w-full items-center justify-center">
                          {!record.isAddButton && (
                            <IconTrash
                              color="#6d6d6d"
                              size={18}
                              onClick={() => handleDelete(empId, record.id)}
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
      <EmployeeList
        selectionMode={SelectionMode.Multiple}
        onSelect={onHandleSelect}
        selectedRecords={selectedRecords}
        setSelectedRecords={setSelectedRecords!}
      />

      <PayrollListModal
        selectionMode={SelectionMode.Multiple}
        onSelect={onHandleSelectPayroll}
        selectedRecords={activeEmployeeId ? employeePayrolls[activeEmployeeId] || [] : []}
        setSelectedRecords={(records) => {
          if (activeEmployeeId) setEmployeePayrolls(activeEmployeeId, records);
        }}
      />
    </Stack>
  );
}
