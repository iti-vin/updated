import { cn } from "@/lib/utils";
import { MOVEMENTS } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/movementEnums";
import { SelectedEmployeeProps } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/types";
import { useEmployeeMovementContext } from "@/modules/employee-management/201Files/EmployeeMovement/context";
import { useEmployeeMovementStore } from "@/modules/employee-management/201Files/EmployeeMovement/store";
import { Flex, Select, Stack, Text } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { Button, DataTable, DatePickerInput, NumberInput, TextInput } from "@shared/components";
import { camelCaseToTwoWordPascalCase, upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import {
  IconCaretRightFilled,
  IconCurrencyPeso,
  IconDatabaseOff,
  IconDots,
  IconRefresh,
  IconSearch,
  IconTrash,
} from "@tabler/icons-react";
import { DataTableRowExpansionProps } from "mantine-datatable";
import { useEffect, useState } from "react";
import { buildOldValues, CreateUpdateMovement } from "../../../../../constants/values";
import { movementTypesWithId } from "../../../../../constants/movementTypes";

export default function SelectedEmployee(props: SelectedEmployeeProps) {
  const [selected, setSelected] = useState<Employee[]>(props.employees);
  const [expandedEmployeeIds, setExpandedEmployeeIds] = useState<number[]>([]);
  const { title } = useEmployeeMovementStore();
  const { registerSubmit } = useEmployeeMovementContext();
  const { setMovementData } = useEmployeeMovementStore();

  const [dateValues, setDateValues] = useState<Record<string, string>>({});
  const [remarks, setRemarks] = useState<Record<string, string>>({});
  const [designation, setDesignation] = useState<Record<string, string>>({});
  const [monthSalaries, setMonthSalaries] = useState<Record<string, string>>({});
  const [activeEmployeeId, setActiveEmployeeId] = useState<number | null>(null);
  const [showReferenceDate, setShowReferenceDate] = useState<Record<string, boolean>>({});
  const [showRemarks, setShowRemarks] = useState<Record<string, boolean>>({});
  const [showSalary, setShowSalary] = useState<Record<string, boolean>>({});

  const onHandleRemove = (id: number) => {
    const filtered = selected.filter((emp) => emp.id !== id);
    setSelected(filtered);
  };

  const shouldShowRowExpansion = !(props.movements.includes("regularization") && props.currentStep === 3);
  type Info = { name: string; oldValue: string; newValue: string };

  const jobInformation: Info[] = [
    { name: "Branch", oldValue: "Branch 1", newValue: "Not Editable" },
    { name: "Department", oldValue: "Department 1", newValue: "Not Editable" },
    { name: "Designation", oldValue: "Designation 1", newValue: "" },
  ];
  const payrollInfo: Info[] = [
    { name: "Month Salary", oldValue: "₱ 20,000.00", newValue: "" },
    { name: "Daily Rate", oldValue: "₱ 909.00", newValue: "-----" },
  ];

  const rowExpansionRender: DataTableRowExpansionProps<Employee> | undefined = shouldShowRowExpansion
    ? {
        allowMultiple: true,
        expanded: { recordIds: expandedEmployeeIds, onRecordIdsChange: setExpandedEmployeeIds },
        content: ({}) => {
          return (
            <Stack className="w-full">
              {((props.currentStep !== 3 && props.movement === MOVEMENTS.PROMOTIONREGULARIZETRANSFER) ||
                props.currentStep === 5) && (
                <DataTable
                  key="name"
                  idAccessor="oldValue"
                  records={jobInformation}
                  headerClassName="bg-gray-100 text-xs"
                  columns={[
                    {
                      accessor: "name",
                      title: "Job Information",
                      width: "40%",
                      cellsClassName: "px-14",
                      titleClassName: "font-[600] text-sm px-14",
                    },
                    {
                      accessor: "oldValue",
                      title: "Old Value",
                      width: "30%",
                      titleClassName: "font-[600] text-sm",
                    },
                    {
                      accessor: "newValue",
                      title: "New Value",
                      width: "30%",
                      titleClassName: "font-[600] text-sm",
                      cellsClassName: "italic text-[#a8a8a8]  py-0 pr-5",
                      render: ({ name, newValue }) => {
                        const isDesignation = name === "Designation";
                        return (
                          <Stack className="w-full h-full">
                            {isDesignation ? (
                              <TextInput rightSection={<IconDots className="cursor-pointer" />} />
                            ) : (
                              newValue
                            )}
                          </Stack>
                        );
                      },
                    },
                  ]}
                />
              )}
              {props.currentStep === 4 &&
                ["promotion", "salaryAdjustment"].some((m) => props.movements.includes(m)) && (
                  <DataTable
                    key="name"
                    idAccessor="oldValue"
                    records={payrollInfo}
                    headerClassName="bg-gray-100 text-xs"
                    columns={[
                      {
                        accessor: "name",
                        width: "40%",
                        cellsClassName: "px-14 italic text-[#a8a8a8]",
                        title: "Payroll Information",
                        titleClassName: "font-[600] text-sm px-14",
                      },
                      {
                        accessor: "oldValue",
                        title: "Old Value",
                        width: "30%",
                        titleClassName: "font-[600] text-sm",
                        cellsClassName: "italic text-[#a8a8a8]",
                      },
                      {
                        accessor: "newValue",
                        title: "New Value",
                        titleClassName: "font-[600] text-sm",
                        width: "30%",
                        cellsClassName: "italic text-[#a8a8a8]  py-0 pr-5",
                        render: ({ name }) => {
                          const isMonthSalary = name === "Month Salary";
                          return (
                            <Stack className="w-full h-full">
                              {isMonthSalary ? (
                                <NumberInput
                                  leftSection={<IconCurrencyPeso size={20} />}
                                  thousandSeparator=","
                                  value={""}
                                  placeholder="Enter month salary"
                                />
                              ) : (
                                ""
                              )}
                            </Stack>
                          );
                        },
                      },
                    ]}
                  />
                )}
            </Stack>
          );
        },
      }
    : undefined;

  useEffect(() => {
    const onHandleSubmit = async () => {
      const dataMap = await buildOldValues(selected);
      const movementData: CreateUpdateMovement = {
        movements: selected.map((emp) => {
          const data = dataMap[emp.id!];

          const oldVal = data.oldValue;
          const newVal = data.oldValue;

          return {
            employeeId: emp.id ?? 0,
            employeeCode: emp.code!,
            employeeName: emp.name!,
            movementType: [
              {
                movementTypeId: movementTypesWithId[props.movement!].id ?? 0,
                movementType: movementTypesWithId[props.movement!].name ?? "",
                dateEffectivity: dateValues[emp.id] || "",
                reason: remarks[emp.id] || "",

                oldValue: JSON.stringify(oldVal),
                newValue: JSON.stringify(newVal),
              },
            ],
          };
        }),
      };
      setMovementData(movementData);
    };
    const register = registerSubmit(onHandleSubmit);

    return register;
  }, [registerSubmit, dateValues, remarks, designation, selected]);

  const handleReferenceDateChange = (id: number, value: string) => {
    setDateValues((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleRemarksChange = (id: number, value: string) => {
    setRemarks((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  return (
    <Stack className="w-full h-full">
      <Text fw={600} size="md" children={camelCaseToTwoWordPascalCase(title)} />
      <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10}>
        <Flex
          align="center"
          px="md"
          gap="xs"
          className="border rounded-md h-full w-[35%]"
          style={{ borderColor: "var(--gray)" }}>
          <Text
            className="w-auto whitespace-nowrap text-[var(--dark-gray)] font-normal text-sm"
            children="Search By:"
          />
          <Select
            variant="outline"
            size="sm"
            radius={8}
            allowDeselect={false}
            data={["Code", "Name"]}
            classNames={{
              option: "text-nowrap",
            }}
            styles={{
              input: { fontWeight: 400, border: "none", color: "#6d6d6d" },
              dropdown: { color: "#6d6d6d", width: "250px" },
            }}
          />
        </Flex>
        <Stack
          className="border-[var(--gray)] flex flex-row items-center justify-between pl-4 w-full h-full"
          style={{ border: "1px solid var(--gray)", borderRadius: 7 }}>
          <IconSearch color="var(--dark-gray)" size={22} />
          <TextInput
            variant="outline"
            placeholder="Search"
            size="md"
            radius={8}
            styles={{ input: { border: "none", fontWeight: 500, height: "fit" } }}
          />
        </Stack>
        <Button
          variant="outlineGray"
          className="h-full min-w-[110px]"
          leftSection={
            <IconRefresh
              size={18}
              color="var(--dark-gray)"
              style={{ animationDuration: "1s", animationDirection: "reverse" }}
            />
          }>
          <Text className="font-semibold text-sm">Refresh</Text>
        </Button>
      </Flex>
      <DataTable
        key={"code"}
        idAccessor={"id"}
        highlightOnHover={true}
        rootClassName="rounded-xl border-2"
        headerClassName="bg-gray-100"
        noRecordsText="No employee Selected"
        noRecordsIcon={<IconDatabaseOff size={70} className="bg-gray-200 p-2 rounded-full" />}
        records={selected}
        columns={[
          {
            accessor: "name",
            title: "Employee Code-Name",
            titleClassName: "text-sm",
            width: "300px",
            cellsClassName: "px-2 py-0",
            render: ({ id, code, name }) => {
              const isExpanded = expandedEmployeeIds.includes(id);
              return (
                <Flex className="items-center gap-2">
                  {shouldShowRowExpansion && (
                    <IconCaretRightFilled
                      size={16}
                      className={cn("transition-transform duration-200", {
                        "rotate-90": isExpanded,
                      })}
                    />
                  )}
                  <span>
                    {code} - {upperCaseToCapitalize(name)}
                  </span>
                </Flex>
              );
            },
          },
          ...(props.movements.includes("regularization") && props.currentStep === 3
            ? [
                {
                  accessor: "employmentStatus",
                  title: "Current Employment Status",
                  render: () => "Contractual",
                },
                {
                  accessor: "startDate",
                  title: "New Employment Status",
                  render: () => "Regular",
                },
              ]
            : []),
          {
            accessor: "referenceDate",
            titleClassName: "text-sm",
            title: "Reference Date",
            width: "240px",
            cellsClassName: "px-4 py-0",
            render: ({}) => {
              return (
                <Stack className="w-full h-full flex flex-row items-center justify-between" gap={0}>
                  <DatePickerInput value={""} setValue={() => {}} placeholder="Select Date" size="sm" />
                </Stack>
              );
            },
          },
          {
            accessor: "remarks",
            titleClassName: "text-sm",
            cellsClassName: "px-4 py-0 truncate",
            title: "Remarks",
            width: "240px",
            render: ({}) => {
              return (
                <Stack className={cn("w-full h-full flex flex-row items-center justify-between p-0")} gap={0}>
                  <TextInput className="w-full" />
                </Stack>
              );
            },
          },
          {
            accessor: "id",
            title: "Action",
            titleClassName: "text-sm",
            textAlign: "center",
            cellsClassName: "px-4 py-0",
            render: ({ id }) => {
              return (
                <div className="items-center justify-center flex">
                  <IconTrash color="#6d6d6d" className="cursor-pointer" size={18} onClick={() => onHandleRemove(id)} />
                </div>
              );
            },
          },
        ]}
        selectable={true}
        rowExpansion={rowExpansionRender}
        selectedRecords={props.selectedEmployees}
        onSelectedRecordsChange={props.setSelectedEmployees!}
        page={1}
        onPageChange={() => {}}
        totalRecords={256}
        recordsPerPage={15}
        paginationText={({ totalRecords }) => `${totalRecords} items found in (0.225) seconds`}
      />
    </Stack>
  );
}
