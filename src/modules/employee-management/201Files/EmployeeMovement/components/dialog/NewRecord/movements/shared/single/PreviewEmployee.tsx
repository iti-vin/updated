import { cn } from "@/lib/utils";
import { Chip, Flex, Stack, Text, Tooltip } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { Button, DataTable, Select, TextInput } from "@shared/components";
import { camelCaseToTwoWordPascalCase, upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import { IconCaretRightFilled, IconDatabaseOff, IconChevronDown, IconRefresh, IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { DataTableColumn, DataTableRowExpansionProps } from "mantine-datatable";

import branches from "../../../../../branch.json";
import { MOVEMENTS } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/movementEnums";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useEmployeeMovementStore } from "@/modules/employee-management/201Files/EmployeeMovement/store";

interface PreviewEmployeeProps {
  employees: Employee[];
  movements: string[];
}

export default function PreviewEmployee(props: PreviewEmployeeProps) {
  const [expandedEmployeeIds, setExpandedEmployeeIds] = useState<number[]>([]);
  const [expandedBranchIds, setExpandedBranchIds] = useState<number[]>([]);

  const [showReferenceDate, setShowReferenceDate] = useState<Record<string, boolean>>({});

  const [selected, _] = useState<Employee[]>(props.employees);

  const { movementData } = useEmployeeMovementStore();

  const movementMap = new Map(movementData.movements.map((m) => [m.employeeCode, m]));

  const selectable =
    props.movements.toString() === "transfer" ||
    props.movements.toString() === "promotion" ||
    props.movements.toString() === "salaryAdjustment";

  const showColumns =
    props.movements.toString() === "regularization" ||
    props.movements.toString() === "resignation" ||
    props.movements.toString() === "endOfContract" ||
    props.movements.toString() === "termination";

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
  const toggleExpand = (code: number) => {
    setExpandedEmployeeIds((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  };

  const rowExpansionRender: DataTableRowExpansionProps<Employee> | undefined = selectable
    ? {
        allowMultiple: true,
        expanded: { recordIds: expandedEmployeeIds },
        content: ({}) => {
          return (
            <Stack className="w-full">
              {(props.movements.toString() === MOVEMENTS.TRANSFER ||
                props.movements.toString() === MOVEMENTS.PROMOTION) && (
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
                      render: ({ newValue }) => {
                        return <Stack className="w-full h-full">{newValue}</Stack>;
                      },
                    },
                  ]}
                />
              )}
              {(props.movements.toString() === MOVEMENTS.PROMOTION ||
                props.movements.toString() === MOVEMENTS.SALARYADJUSMENT) && (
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
                      cellsClassName: "text-[#a8a8a8]",
                    },
                    {
                      accessor: "newValue",
                      title: "New Value",
                      titleClassName: "font-[600] text-sm",
                      width: "30%",
                      cellsClassName: "text-[#a8a8a8]  py-0 pr-5",
                      render: ({}) => {
                        return <Stack className="w-full h-full">{`₱ 35,000`}</Stack>;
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

  const employmentColumns: DataTableColumn<Employee>[] = [
    {
      accessor: "employmentStatus",
      title: "Current Employment Status",
      titleClassName: "text-sm",
      render: (record) => {
        const movement = movementMap.get(record.code ?? "");

        return movement?.movementType?.[0]?.newValue ?? "—";
      },
    },
    {
      accessor: "startDate",
      title: "Employee Start Date",
      titleClassName: "text-sm",
    },
  ];

  return (
    <Stack className="w-full h-full">
      <Text fw={600} size="md" children={camelCaseToTwoWordPascalCase(props.movements.toString())} />
      <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10}>
        <Stack className="w-full flex flex-row">
          <Stack
            className="border-[#A8A8A8] flex flex-row items-center justify-center w-[25%] px-2"
            style={{ border: "1px solid #A8A8A8", borderRadius: 10 }}
            gap={0}>
            <Text fz={14} className="w-auto whitespace-nowrap" fw={200} c={"#6d6d6d"} children="Search By:" />
            <Select
              variant="outline"
              size="md"
              radius={8}
              value={"Code"}
              //   onChange={(val) => setFilterType(val!)}
              data={["Code", "Name"]}
              className="w-[60%]"
              rightSection={<IconChevronDown color="#6d6d6d" size={15} />}
              styles={{ input: { fontWeight: 500, fontFamily: "Poppins", border: "none", fontSize: 14 } }}
            />
          </Stack>
          <TextInput
            variant="outline"
            size="md"
            placeholder="Search"
            // value={searchValue}
            // onChange={(e) => setSearchValue(e.currentTarget.value)}
            radius={8}
            className="w-[30%]"
            leftSection={<IconSearch color="#6d6d6d" size={18} stroke={2} />}
            styles={{
              input: { border: "1px solid #A8A8A8", fontWeight: 500, fontFamily: "Poppins", fontSize: 14 },
            }}
          />
        </Stack>
        <Button
          leftSection={<IconRefresh color="#a8a8a8" />}
          w={120}
          size="md"
          variant="outline"
          className="text-[#6d6d6d] border-[#a8a8a8]">
          Refresh
        </Button>
      </Flex>
      {props.movements.toString() === MOVEMENTS.TRANSFER ? (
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
                    <span>{branchName}</span>
                  </Flex>
                );
              },
            },
          ]}
          records={branches.items}
          rowExpansion={{
            allowMultiple: true,
            expanded: {
              recordIds: expandedBranchIds,
              onRecordIdsChange: setExpandedBranchIds,
            },
            content: ({ record }) => (
              <DataTable
                key={`branch-${record.id}`}
                idAccessor="id"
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
                    titleClassName: "font-[600] text-sm px-14",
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
                      return (
                        <Stack className="w-full h-full flex flex-row items-center justify-between" gap={0}>
                          <Text fz={13} c="#6d6d6d">
                            20,000
                          </Text>
                          <Tooltip label="ToolTip">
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
                      return (
                        <Stack
                          className={cn(
                            "w-full h-full flex flex-row items-center justify-between p-0",
                            isVisible ? "w-[200px]" : "w-[100px]"
                          )}
                          onClick={(e) => e.stopPropagation()}
                          gap={0}>
                          <Text fz={12}>Lorem ipsum...</Text>
                        </Stack>
                      );
                    },
                  },
                ]}
                records={props.employees.filter((emp) => emp?.company?.branch?.id === record.id)}
                rowExpansion={rowExpansionRender}
              />
            ),
          }}
          page={40}
          onPageChange={() => {}}
          totalRecords={256}
          recordsPerPage={15}
          paginationText={({ totalRecords }) => `${totalRecords} items found in (0.225) seconds`}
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
              cellsClassName: "px-2",
              width: "350px",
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
            ...(showColumns ? employmentColumns : []),
            {
              accessor: "",
              titleClassName: "text-sm",
              title: "Reference Date",
              width: "240px",
              cellsClassName: "px-4 py-0",
              render: ({ code }) => {
                const movement = movementMap.get(code ?? "");
                const date = movement?.movementType?.[0]?.dateEffectivity ?? new Date().toString();

                return (
                  <Stack className="w-full h-full flex flex-row items-center justify-between" gap={0}>
                    <Text fz={13} c="#6d6d6d">
                      {DateTimeUtils.getIsoDateWord(date)}
                    </Text>
                    <Chip
                      size="xs"
                      color="#6d6d6d"
                      checked={false}
                      className="border-[1.5px] rounded-xl border-[#a8a8a8]">
                      <Text fz={13} c="#6d6d6d">
                        Suggested
                      </Text>
                    </Chip>
                  </Stack>
                );
              },
            },
            {
              accessor: "",
              titleClassName: "text-sm",
              cellsClassName: "px-4 py-0 truncate",
              title: "Remarks",
              render: ({ id, code }) => {
                const isVisible = showReferenceDate[id] || false;
                const movement = movementMap.get(code ?? "");
                const remarks = movement?.movementType?.[0]?.reason ?? "";
                return (
                  <Stack
                    className={cn(
                      "w-full h-full flex flex-row items-center justify-between p-0",
                      isVisible ? "w-[200px]" : "w-[100px]"
                    )}
                    gap={0}>
                    <Text fz={12}>{remarks}</Text>
                  </Stack>
                );
              },
            },
          ]}
          records={selected}
          rowExpansion={rowExpansionRender}
          page={1}
          onPageChange={() => {}}
          totalRecords={selected.length}
          recordsPerPage={selected.length}
          paginationText={({ totalRecords }) => `Showing ${totalRecords} selected employees`}
        />
      )}
    </Stack>
  );
}
