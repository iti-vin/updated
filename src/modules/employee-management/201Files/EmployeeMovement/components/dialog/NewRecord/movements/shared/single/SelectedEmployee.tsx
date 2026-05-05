import { cn } from "@/lib/utils";
import { Chip, Flex, Stack, Text, Tooltip } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { Button, DataTable, DatePickerInput, NumberInput, Select, TextInput } from "@shared/components";
import { camelCaseToTwoWordPascalCase, upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import {
  IconCaretRightFilled,
  IconDatabaseOff,
  IconTrash,
  IconRefresh,
  IconSearch,
  IconCurrencyPeso,
} from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";
import { DataTableRowExpansionProps } from "mantine-datatable";
import { MOVEMENTS } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/movementEnums";
import {
  movementTypes,
  movementTypesWithId,
} from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/movementTypes";
import { SelectedEmployeesProps } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/types";
import { formatName, getWorkingDaysInMonth } from "@shared/utils/sharedUtils";
import LookUpPagination from "@shared/modules/maintenance/components/LookUpPagination";
import { useEmployeeMovementStore } from "@/modules/employee-management/201Files/EmployeeMovement/store";
import { buildOldValues, CreateUpdateMovement, mapProfileToOldValue } from "../../../../../constants/values";
import { useEmployeeMovementContext } from "@/modules/employee-management/201Files/EmployeeMovement/context";
import DesignationListModal from "@shared/modules/maintenance/DesignationListModal";
import { SelectionMode } from "@shared/assets/enums/Modal";
import { FieldType } from "@shared/components/input-fields/text-input";
import { useBranchLookUp } from "@shared/api/lookups";
import { ProfileResponse } from "@shared/api/lookups/profile";

type Movement = (typeof movementTypes)[number]["key"];

interface SelectedEmployeeProps extends SelectedEmployeesProps {
  employees: Employee[];
  movement?: Movement;
}

export default function SelectedEmployee(props: SelectedEmployeeProps) {
  const [expandedEmployeeIds, setExpandedEmployeeIds] = useState<number[]>([]);
  const [expandedBranchIds, setExpandedBranchIds] = useState<number[]>([]);

  const [dateValues, setDateValues] = useState<Record<string, string>>({});
  const [remarks, setRemarks] = useState<Record<string, string>>({});
  const [designation, setDesignation] = useState<Record<string, string>>({});
  const [monthSalaries, setMonthSalaries] = useState<Record<string, string>>({});
  const [activeEmployeeId, setActiveEmployeeId] = useState<number | null>(null);
  const [showReferenceDate, setShowReferenceDate] = useState<Record<string, boolean>>({});
  const [showRemarks, setShowRemarks] = useState<Record<string, boolean>>({});
  const [showSalary, setShowSalary] = useState<Record<string, boolean>>({});

  const [selectBranch, setSelectedBranch] = useState<any>();

  const { setMovementData } = useEmployeeMovementStore();

  const selectable =
    props.movement === "transfer" || props.movement === "promotion" || props.movement === "salaryAdjustment";

  const showColumns =
    props.movement === "regularization" ||
    props.movement === "resignation" ||
    props.movement === "endOfContract" ||
    props.movement === "termination";

  type Info = { name: string; oldValue: string; newValue: string };

  const toggleExpand = (code: number) => {
    setExpandedEmployeeIds((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  };

  const [openDesignation, setOpenDesignation] = useState(false);

  const rowExpansionRender: DataTableRowExpansionProps<Employee> | undefined = selectable
    ? {
        allowMultiple: true,
        expanded: { recordIds: expandedEmployeeIds },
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
            <Stack className="w-full gap-0">
              {(props.movement === MOVEMENTS.TRANSFER || props.movement === MOVEMENTS.PROMOTION) && (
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
                      cellsClassName: "text-[#a8a8a8]  py-0 pr-5",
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
              {(props.movement === MOVEMENTS.PROMOTION || props.movement === MOVEMENTS.SALARYADJUSMENT) && (
                <DataTable
                  key="name"
                  idAccessor="oldValue"
                  records={payrollInfo}
                  headerClassName="bg-gray-100 text-xs"
                  columns={[
                    {
                      accessor: "name",
                      width: "40%",
                      cellsClassName: "px-14 text-[#a8a8a8]",
                      title: "Payroll Information",
                      titleClassName: "font-[600] text-sm px-14",
                    },
                    {
                      accessor: "oldValue",
                      title: "Old Value",
                      width: "30%",
                      titleClassName: "font-[600] text-sm",
                      cellsClassName: "text-[#a8a8a8]",
                    },
                    {
                      accessor: "newValue",
                      title: "New Value",
                      titleClassName: "font-[600] text-sm",
                      width: "30%",
                      cellsClassName: "text-[#a8a8a8]  py-0 pr-5",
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

  const { data } = useBranchLookUp();

  const filteredBranches = (data?.items || []).filter((branch) => {
    const branchNumericId = Number(String(branch.id).replace(/^B/, ""));
    return employeeBranchIds.has(branchNumericId);
  });

  const [searchBy, setSearchBy] = useState<"Code" | "Name">("Name");
  const [searchValue, setSearchValue] = useState("");
  const [selected, setSelected] = useState<Employee[]>(props.employees);

  const onHandleRemove = (id: number) => {
    setSelected((prev) => prev.filter((emp) => emp.id !== id));
  };

  const filteredRecords = useMemo(() => {
    if (!searchValue.trim()) return selected;
    const lowerSearch = searchValue.toLowerCase();

    return selected.filter((employee) => {
      if (searchBy === "Code") {
        return (employee.code! || "").toLowerCase().includes(lowerSearch);
      } else if (searchBy === "Name") {
        return employee.name.toLowerCase().includes(lowerSearch);
      }
      return false;
    });
  }, [selected, searchBy, searchValue]);

  const { registerSubmit } = useEmployeeMovementContext();

  const buildNewValue = (profile: ProfileResponse, emp: Employee) => {
    switch (props.movement) {
      case "regularization":
        return mapProfileToOldValue(profile, {
          ID_EmploymentStatus: 2,
          Name_EmploymentStatus: "Regular",
        });

      case "transfer":
        return mapProfileToOldValue(profile, {
          ID_Designation: Number(designation[emp.id]),
          Name_Designation: designation[emp.id],
        });

      case "salaryAdjustment":
        return mapProfileToOldValue(profile, {
          MonthlyRate: monthSalaries[emp.id],
        });

      case "resignation":
        return mapProfileToOldValue(profile, {
          ID_EmploymentStatus: 3,
          Name_EmploymentStatus: "Resigned",
        });

      case "termination":
        return mapProfileToOldValue(profile, {
          ID_EmploymentStatus: 4,
          Name_EmploymentStatus: "Terminated",
        });

      case "endOfContract":
        return mapProfileToOldValue(profile, {
          ID_EmploymentStatus: 6,
          Name_EmploymentStatus: "Terminated",
        });

      case "promotion":
        return mapProfileToOldValue(profile, {
          ID_Designation:
            Number(designation[emp.id]) ?? profile.recordInformation.workInformation.company.designation?.id,
          Name_Designation: designation[emp.id] ?? profile.recordInformation.workInformation.company.designation?.name,
          MonthlyRate: monthSalaries[emp.id] ?? profile.recordInformation.payrollInformation.salaryInformation.monthly,
        });

      case "earlyRetirement":
      case "mandatoryRetirement":
      case "optionalRetirement":
      case "retirement":
        return mapProfileToOldValue(profile, {
          ID_EmploymentStatus: 7,
          Name_EmploymentStatus: "Retired",
        });

      default:
        return mapProfileToOldValue(profile);
    }
  };

  useEffect(() => {
    const onHandleSubmit = async () => {
      const dataMap = await buildOldValues(props.employees);
      const movementData: CreateUpdateMovement = {
        movements: props.employees.map((emp) => {
          const data = dataMap[emp.id!];

          const oldVal = data.oldValue;
          const newVal = buildNewValue(data.profile, emp);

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
  }, [registerSubmit, dateValues, remarks, designation]);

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
      <Text
        fw={600}
        size="md"
        children={camelCaseToTwoWordPascalCase(
          props.movement === "correction" ? `${props.movement} Types` : props.movement
        )}
      />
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
            value={searchBy}
            onChange={(val) => {
              if (!val) return;
              setSearchBy(val as any);
            }}
            classNames={{ option: "text-nowrap" }}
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
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onBlur={(e) => setSearchValue(e.target.value)}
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

      {props.movement === MOVEMENTS.TRANSFER ? (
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
              render: ({ id, name }) => {
                const isExpanded = expandedBranchIds.includes(id);
                return (
                  <Flex className="items-center gap-2">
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
                    <span>{name}</span>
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
                key={`branch-${record.id}`}
                idAccessor={"id"}
                highlightOnHover
                rootClassName="rounded-xl border"
                headerClassName="bg-gray-100"
                noRecordsText="No employees under this branch"
                tableClassName="pl-10"
                selectionColumnClassName="pl-12"
                columns={[
                  {
                    accessor: "name",
                    title: "Employee Code-Name",
                    titleClassName: "font-[600] text-sm",
                    cellsClassName: "italic text-[#a8a8a8]  py-0 pr-5",
                    render: ({ id, code, name }) => {
                      const isExpanded = expandedEmployeeIds.includes(id);
                      return (
                        <Flex className="items-center gap-2">
                          {selectable && (
                            <IconCaretRightFilled
                              size={16}
                              className={cn("transition-transform duration-200", {
                                "rotate-90": isExpanded,
                              })}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(id);
                              }}
                            />
                          )}
                          <span>
                            {code} - {upperCaseToCapitalize(name)}
                          </span>
                        </Flex>
                      );
                    },
                  },
                  {
                    accessor: "",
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
                    accessor: "",
                    titleClassName: "text-sm",
                    cellsClassName: "px-4 py-0 truncate",
                    title: "Remarks",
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
                records={props.employees.filter((emp) => emp?.company?.branch?.id === record.id)}
                rowExpansion={rowExpansionRender}
                selectable={true}
                selectedRecords={props.selectedEmployees}
                onSelectedRecordsChange={props.setSelectedEmployees!}
              />
            ),
          }}
        />
      ) : (
        <DataTable
          key={"code"}
          idAccessor={"id"}
          highlightOnHover={true}
          rootClassName="rounded-xl border-2"
          noRecordsText="No employee Selected"
          noRecordsIcon={<IconDatabaseOff size={70} className="bg-gray-200 p-2 rounded-full" />}
          columns={[
            {
              accessor: "name",
              title: "Employee Code-Name",
              cellsClassName: "p-0",
              titleClassName: "text-sm",
              width: "350px",
              render: ({ id, code, name }) => {
                const isExpanded = expandedEmployeeIds.includes(id);
                const isRemarks = showRemarks[id] || false;
                const isReferenceDate = showReferenceDate[id] || false;
                return (
                  <Stack
                    className={cn(
                      "w-full h-full flex flex-row justify-start gap-0 items-center min-h-[32px]",
                      isRemarks || isReferenceDate ? " bg-blue-100" : ""
                    )}>
                    {selectable && (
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
                    <Text fz={12} pl={10}>
                      {code} - {upperCaseToCapitalize(name)}
                    </Text>
                  </Stack>
                );
              },
            },
            ...(showColumns
              ? [
                  {
                    accessor: "employmentStatus",
                    title: "Current Employment Status",
                    titleClassName: "text-sm",
                    cellsClassName: "p-0",
                    render: ({ id }: any) => {
                      const isRemarks = showRemarks[id] || false;
                      const isReferenceDate = showReferenceDate[id] || false;
                      return (
                        <Stack
                          className={cn(
                            "w-full h-full flex flex-row justify-center gap-0 items-center min-h-[32px]",
                            isRemarks || isReferenceDate ? " bg-blue-100" : ""
                          )}>
                          Probationary
                        </Stack>
                      );
                    },
                  },
                  {
                    accessor: "startDate",
                    title: "Employee Start Date",
                    titleClassName: "text-sm",
                    cellsClassName: "p-0",
                    render: ({ id }: any) => {
                      const isRemarks = showRemarks[id] || false;
                      const isReferenceDate = showReferenceDate[id] || false;
                      const value = dateValues[id] || "";

                      return (
                        <Stack
                          className={cn(
                            "w-full h-full flex flex-row justify-center items-center min-h-[32px] gap-0",
                            isRemarks || isReferenceDate ? " bg-blue-100" : ""
                          )}>
                          {value}
                        </Stack>
                      );
                    },
                  },
                ]
              : []),
            {
              accessor: "referenceDate",
              titleClassName: "text-sm",
              title: "Reference Date",
              width: "240px",
              cellsClassName: "p-0",
              render: ({ id }) => {
                const isRemarks = showRemarks[id] || false;
                const isReferenceDate = showReferenceDate[id] || false;

                const value = dateValues[id] || DateTimeUtils.getIsoDateWithMonthName(new Date().toDateString());

                return (
                  <Stack
                    className={cn(
                      "w-full h-full flex flex-row justify-center gap-5 items-center min-h-[32px]",
                      isRemarks || isReferenceDate ? " bg-blue-100" : ""
                    )}
                    gap={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowReferenceDate((prev) => ({ ...prev, [id]: !prev[id] }));
                    }}>
                    {isReferenceDate ? (
                      <DatePickerInput
                        value={value}
                        setValue={(value) => {
                          handleReferenceDateChange(id, DateTimeUtils.getIsoDateToIso(value!));
                        }}
                        onDateSelected={() => setShowReferenceDate((prev) => ({ ...prev, [id]: false }))}
                        placeholder="Select Date"
                        size="xs"
                        placeHolderClassName="text-sm"
                        className="w-full bg-white border-[1px] rounded-r-md h-full"
                      />
                    ) : (
                      <>
                        <Text fz={13} c="#6d6d6d">
                          {value}
                        </Text>
                        <Chip size="xs" color="#6d6d6d" className="border-[1.5px] rounded-xl border-[#a8a8a8]">
                          <Text fz={13} c="#6d6d6d">
                            Suggested
                          </Text>
                        </Chip>
                      </>
                    )}
                  </Stack>
                );
              },
            },
            {
              accessor: "remarks",
              titleClassName: "text-sm",
              cellsClassName: "p-0 truncate",
              title: "Remarks",
              width: "220px",
              render: ({ id }) => {
                const isRemarks = showRemarks[id] || false;
                const isReferenceDate = showReferenceDate[id] || false;
                const value = remarks[id] || "";
                return (
                  <Stack
                    className={cn(
                      "w-full h-full flex flex-row justify-between items-center min-h-[32px] px-2",
                      isRemarks || isReferenceDate ? " bg-blue-100" : ""
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isRemarks) {
                        setShowRemarks((prev) => ({ ...prev, [id]: !prev[id] }));
                      }
                    }}
                    gap={0}>
                    {isRemarks ? (
                      <TextInput
                        className="w-full text-sm"
                        size="xs"
                        styles={{
                          input: { fontSize: "0.85rem" }, // text-sm
                        }}
                        value={remarks[id] || ""}
                        onChange={(e) => {
                          handleRemarksChange(id, e.currentTarget?.value!);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === "Tab") {
                            e.preventDefault();
                            setShowRemarks((prev) => ({ ...prev, [id]: false }));
                            setShowReferenceDate((prev) => ({ ...prev, [id]: false }));
                          }
                        }}
                      />
                    ) : (
                      <Text fz={12} pl={10}>
                        {value}
                      </Text>
                    )}
                  </Stack>
                );
              },
            },
            {
              accessor: "action",
              title: "Action",
              titleClassName: "text-sm",
              cellsClassName: "p-0",
              textAlign: "center",
              render: ({ id }) => {
                const isRemarks = showRemarks[id] || false;
                const isReferenceDate = showReferenceDate[id] || false;
                return (
                  <Stack
                    className={cn(
                      "w-full h-full flex flex-row justify-center gap-0 items-center min-h-[32px]",
                      isRemarks || isReferenceDate ? " bg-blue-100" : ""
                    )}>
                    <IconTrash
                      color="#6d6d6d"
                      className="cursor-pointer"
                      size={18}
                      onClick={() => onHandleRemove(id)}
                    />
                  </Stack>
                );
              },
            },
          ]}
          records={filteredRecords}
          selectable={true}
          selectedRecords={props.selectedEmployees!}
          onSelectedRecordsChange={(employee) => {
            props.setSelectedEmployees!(employee);
            setShowRemarks({});
            setShowReferenceDate({});
          }}
          rowExpansion={rowExpansionRender}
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

      <LookUpPagination
        recordsLength={filteredRecords.length}
        pageSize={1}
        time={String(1.324)}
        currentPage={1}
        pageCount={1}
        startNumber={1}
        lastNumber={filteredRecords.length}
        // onPageSizeChange={handlePageSizeChange}
        // onPageNumberChange={handlePageChange}
      />
    </Stack>
  );
}
