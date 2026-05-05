import { cn } from "@/lib/utils";
import { SelectedEmployeesProps } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/types";
import { useEmployeeMovementStore } from "@/modules/employee-management/201Files/EmployeeMovement/store";
import { Chip, Flex, Stack, Text, Tooltip } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { Button, DataTable, DatePickerInput, NumberInput, Select, TextInput } from "@shared/components";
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
import { useCallback, useEffect, useState } from "react";

import branches from "../../../../../branch.json";
import { MOVEMENTS } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/movementEnums";
import { buildOldValues, CreateUpdateMovement } from "../../../../../constants/values";
import { movementTypesWithId } from "../../../../../constants/movementTypes";
import { useEmployeeMovementContext } from "@/modules/employee-management/201Files/EmployeeMovement/context";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { formatName, getWorkingDaysInMonth } from "@shared/utils/sharedUtils";
import { FieldType } from "@shared/components/input-fields/text-input";
import DesignationListModal from "@shared/modules/maintenance/DesignationListModal";
import { SelectionMode } from "@shared/assets/enums/Modal";

interface SelectedEmployeeProps extends SelectedEmployeesProps {
  employees: Employee[];
  movements: string[];
  currentStep?: number;
  movement: string;

  refSubmit?: (fn: () => Promise<void> | void) => void;
}

export default function SelectedEmployee(props: SelectedEmployeeProps) {
  const [selected, setSelected] = useState<Employee[]>(props.employees);
  const [expandedEmployeeIds, setExpandedEmployeeIds] = useState<number[]>([]);
  const [expandedBranchIds, setExpandedBranchIds] = useState<number[]>([]);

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

  const { title } = useEmployeeMovementStore();

  const onHandleRemove = (id: number) => {
    const filtered = selected.filter((emp) => emp.id !== id);
    setSelected(filtered);
  };

  type Info = { name: string; oldValue: string; newValue: string };

  const shouldShowRowExpansion = !(props.movements.includes("regularization") && props.currentStep === 3);

  // Step determines which movement to check in the array
  const currentMovement = props.currentStep === 3 ? props.movements[0] : props.movements[1];

  // Job Info: show if the current movement is transfer or promotion
  const showJobInfo = ["transfer", "promotion"].includes(currentMovement);

  // Payroll Info: show if the current movement is promotion or salaryAdjustment
  const showPayrollInfo = ["promotion", "salaryAdjustment"].includes(currentMovement);

  const [openDesignation, setOpenDesignation] = useState(false);
  const rowExpansionRender: DataTableRowExpansionProps<Employee> | undefined = shouldShowRowExpansion
    ? {
        allowMultiple: true,
        expanded: { recordIds: expandedEmployeeIds, onRecordIdsChange: setExpandedEmployeeIds },
        content: ({ record }) => {
          const jobInformation: Info[] = [
            {
              name: "Branch",
              oldValue: formatName(record.company?.branch?.name ?? ""),
              newValue: "Not Editable",
            },
            {
              name: "Department",
              oldValue: formatName(record.company?.department?.name ?? ""),
              newValue: "Not Editable",
            },
            {
              name: "Designation",
              oldValue: formatName(record.company?.designation?.name ?? ""),
              newValue: "",
            },
          ];

          const payrollInfo: Info[] = [
            { name: "Month Salary", oldValue: "₱ 20,000.00", newValue: "" },
            { name: "Daily Rate", oldValue: "₱ 909.00", newValue: "-----" },
          ];

          return (
            <Stack className="w-full">
              {showJobInfo && (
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
                              <TextInput
                                type={FieldType.LookUp}
                                value={designation[record.id] ?? ""}
                                onClickLookUp={() => {
                                  setActiveEmployeeId(record.id);
                                  setOpenDesignation(true);
                                }}
                              />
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
              {showPayrollInfo && (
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
                        const isVisible = showSalary[record.id] || false;
                        const value = monthSalaries[record.id] || "";
                        // const days = 22;
                        const today = new Date();
                        const year = today.getFullYear();
                        const month = today.getMonth() + 1;

                        // Dynamically count working days
                        const days = getWorkingDaysInMonth(year, month);
                        const total = Number(value) / days;
                        return (
                          <Stack
                            className="w-full h-full flex flex-row items-center min-h-[32px]"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!isVisible && isMonthSalary) {
                                setShowSalary((prev) => ({ ...prev, [record.id]: true }));
                              }
                            }}>
                            {isMonthSalary ? (
                              isVisible ? (
                                <NumberInput
                                  leftSection={<IconCurrencyPeso size={20} />}
                                  thousandSeparator=","
                                  value={value}
                                  placeholder="Enter month salary"
                                  onChange={(numValue) => {
                                    setMonthSalaries((prev) => ({
                                      ...prev,
                                      [record.id]: numValue?.toString() || "",
                                    }));
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === "Tab") {
                                      e.preventDefault();
                                      setShowSalary((prev) => ({ ...prev, [record.id]: false }));
                                    }
                                  }}
                                  onBlur={() => {
                                    setShowSalary((prev) => ({ ...prev, [record.id]: false }));
                                  }}
                                />
                              ) : (
                                value &&
                                `₱ ${
                                  !Number.isNaN(parseFloat(value)) ? value.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : value
                                }`
                              )
                            ) : (
                              value &&
                              `₱ ${
                                !Number.isNaN(Number(total))
                                  ? Number(total).toLocaleString("en-PH", {
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2,
                                    })
                                  : total
                              }`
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

  const employeeBranchIds = new Set(props.employees.map((e) => Number(e.company?.branch.id)).filter(Boolean));

  const filteredBranches = (branches.items || []).filter((branch) => {
    const branchNumericId = Number(String(branch.branchId).replace(/^B/, ""));
    return employeeBranchIds.has(branchNumericId);
  });

  const [selectBranch, setSelectedBranch] = useState<any>();
  const toggleExpand = (code: number) => {
    setExpandedEmployeeIds((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  };

  const onHandleSubmit = useCallback(async () => {
    const dataMap = await buildOldValues(selected);

    const movementData: CreateUpdateMovement = {
      movements: selected.map((emp) => {
        const data = dataMap[emp.id!];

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
              oldValue: JSON.stringify(data.oldValue),
              newValue: JSON.stringify(data.oldValue),
            },
          ],
        };
      }),
    };

    setMovementData(movementData);
  }, [selected, dateValues, remarks, designation]);

  useEffect(() => {
    props.refSubmit!(onHandleSubmit);
  }, [props.refSubmit, onHandleSubmit]);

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

      {title === MOVEMENTS.TRANSFER ? (
        <DataTable
          key={`branchId`}
          idAccessor={"id"}
          highlightOnHover={true}
          rootClassName="rounded-xl border-2"
          headerClassName="bg-gray-100"
          noRecordsText="No employee Selected"
          noRecordsIcon={<IconDatabaseOff size={70} className="bg-gray-200 p-2 rounded-full" />}
          columns={[
            {
              accessor: "id",
              title: "Branch",
              titleClassName: "text-sm",
              render: ({ id, branchName }) => {
                const isExpanded = expandedBranchIds.includes(id);
                return (
                  <Flex className="items-center gap-2">
                    <Tooltip
                      label={isExpanded ? "Collapse" : "Expand"}
                      color="gray"
                      position="bottom"
                      classNames={{ tooltip: "text-[12px]" }}>
                      <IconCaretRightFilled
                        size={16}
                        className={cn("transition-transform duration-200 cursor-pointer", {
                          "rotate-90": isExpanded,
                        })}
                        onClick={() => {
                          setExpandedBranchIds((prev) =>
                            prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
                          );
                        }}
                      />
                    </Tooltip>
                    <span>{branchName}</span>
                  </Flex>
                );
              },
            },
            {
              accessor: "id",
              title: "Action",
              titleClassName: "text-sm",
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
          records={filteredBranches}
          selectable={true}
          selectedRecords={selectBranch}
          onSelectedRecordsChange={setSelectedBranch!}
          rowExpansion={{
            allowMultiple: true,
            expanded: {
              recordIds: expandedBranchIds,
              onRecordIdsChange: setExpandedBranchIds,
            },
            content: ({ record }) => (
              <DataTable
                key={`branch-employee-${record.branchId}`}
                idAccessor={"id"}
                highlightOnHover={true}
                headerClassName="bg-gray-100"
                noRecordsText="No employee Selected"
                tableClassName="pl-10"
                selectionColumnClassName="pl-12"
                noRecordsIcon={<IconDatabaseOff size={70} className="bg-gray-200 p-2 rounded-full" />}
                columns={[
                  {
                    accessor: "name",
                    title: "Employee Code-Name",
                    titleClassName: "text-sm",
                    width: "350px",
                    cellsClassName: "px-2 py-0",
                    render: ({ id, code, name }) => {
                      const isExpanded = expandedEmployeeIds.includes(id);
                      return (
                        <Flex className="items-center gap-2">
                          {shouldShowRowExpansion && (
                            <Tooltip
                              label={isExpanded ? "Collapse" : "Expand"}
                              color="gray"
                              position="bottom"
                              classNames={{ tooltip: "text-[12px]" }}>
                              <IconCaretRightFilled
                                size={16}
                                className={cn(
                                  "transition-transform duration-200 cursor-pointer hover:border-[1px] hover:border-blue-100",
                                  {
                                    "rotate-90": isExpanded,
                                  }
                                )}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleExpand(id);
                                }}
                              />
                            </Tooltip>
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
                records={props.employees.filter((emp) => emp.company?.branch.id === record.id)}
                selectable={true}
                rowExpansion={rowExpansionRender}
                selectedRecords={props.selectedEmployees}
                onSelectedRecordsChange={props.setSelectedEmployees!}
                page={1}
                onPageChange={() => {}}
                recordsPerPage={4}
                totalRecords={props.employees.filter((emp) => emp.company?.branch.id === record.id).length}
                paginationText={({ totalRecords }) => `${totalRecords} items found in (0.225) seconds`}
              />
            ),
          }}
          page={1}
          onPageChange={() => {}}
          totalRecords={256}
          recordsPerPage={15}
          paginationText={({ from, to, totalRecords }) =>
            `Showing ${from}-${to} of ${totalRecords} items found in (0.225) seconds`
          }
        />
      ) : (
        <DataTable
          key={"code"}
          idAccessor={"id"}
          highlightOnHover={true}
          rootClassName="rounded-xl border-2"
          headerClassName="bg-gray-100"
          noRecordsText="No employee Selected"
          noRecordsIcon={<IconDatabaseOff size={70} className="bg-gray-200 p-2 rounded-full" />}
          columns={[
            {
              accessor: "name",
              title: "Employee Code-Name",
              titleClassName: "text-sm",
              width: "350px",
              cellsClassName: "px-2 py-0",
              render: ({ id, code, name }) => {
                const isExpanded = expandedEmployeeIds.includes(id);
                return (
                  <Flex className="items-center gap-2">
                    {shouldShowRowExpansion && (
                      <Tooltip
                        label={isExpanded ? "Collapse" : "Expand"}
                        color="gray"
                        position="bottom"
                        classNames={{ tooltip: "text-[12px]" }}>
                        <IconCaretRightFilled
                          size={16}
                          className={cn(
                            "transition-transform duration-200 cursor-pointer hover:border-[1px] hover:border-blue-100",
                            {
                              "rotate-90": isExpanded,
                            }
                          )}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpand(id);
                          }}
                        />
                      </Tooltip>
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
              render: ({ id }) => {
                const isVisible = showReferenceDate[id] || false;
                const value = dateValues[id] || DateTimeUtils.getIsoDateWithMonthName(new Date().toDateString());
                return (
                  <Stack className="w-full h-full flex flex-row items-center justify-between" gap={0}>
                    {isVisible ? (
                      <DatePickerInput
                        value={value}
                        setValue={(value) => {
                          handleReferenceDateChange(id, DateTimeUtils.getIsoDateToIso(value!));
                        }}
                        placeholder="Select Date"
                        size="sm"
                        className="w-full bg-white border-[1px] rounded-r-md"
                      />
                    ) : (
                      <>
                        <Text fz={13} c="#6d6d6d">
                          {value}
                        </Text>
                        <Tooltip label="Tooltip" color="blue">
                          <Chip
                            size="xs"
                            color="#6d6d6d"
                            onClick={() => setShowReferenceDate((prev) => ({ ...prev, [id]: true }))}
                            className="border-[1.5px] rounded-xl border-[#a8a8a8]">
                            <Text fz={13} c="#6d6d6d">
                              Suggested
                            </Text>
                          </Chip>
                        </Tooltip>
                      </>
                    )}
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
              render: ({ id }) => {
                const isVisible = showReferenceDate[id] || false;
                const value = remarks[id] || "";
                return (
                  <Stack
                    className={cn(
                      "w-full h-full flex flex-row items-center justify-between p-0",
                      isVisible ? "w-[200px]" : "w-[100px]"
                    )}
                    onClick={(e) => e.stopPropagation()}
                    gap={0}>
                    {isVisible ? (
                      <TextInput
                        className="w-full"
                        value={remarks[id] || ""}
                        onChange={(e) => {
                          handleRemarksChange(id, e.currentTarget.value);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === "Tab") {
                            e.preventDefault();
                            setShowReferenceDate((prev) => ({ ...prev, [id]: false }));
                          }
                        }}
                      />
                    ) : (
                      <Text fz={12}>{value}</Text>
                    )}
                  </Stack>
                );
              },
            },
            {
              accessor: "id",
              title: "Action",
              titleClassName: "text-sm",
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
          records={selected}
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
      )}

      <DesignationListModal
        opened={openDesignation}
        onClose={() => setOpenDesignation(false)}
        selectionMode={SelectionMode.Single}
        selectedDesignation={[]}
        setSelectedDesignation={(record) => {
          if (!activeEmployeeId) return;

          const selected = record[0];

          setDesignation((prev) => ({
            ...prev,
            [activeEmployeeId]: selected?.name ?? "",
          }));

          setOpenDesignation(false);
        }}
      />
    </Stack>
  );
}
