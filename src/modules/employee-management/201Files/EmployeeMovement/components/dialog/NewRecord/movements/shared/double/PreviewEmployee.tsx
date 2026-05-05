import { useEmployeeMovementStore } from "@/modules/employee-management/201Files/EmployeeMovement/store";
import { Flex, Stack, Text } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { Button, DataTable, Select, TextInput } from "@shared/components";
import { camelCaseToTwoWordPascalCase, upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import { IconDatabaseOff, IconRefresh, IconSearch } from "@tabler/icons-react";
import { useEffect } from "react";
import { buildOldValues, CreateUpdateMovement } from "../../../../../constants/values";
import { useEmployeeMovementContext } from "@/modules/employee-management/201Files/EmployeeMovement/context";
import { movementTypesWithId } from "../../../../../constants/movementTypes";

interface PreviewEmployeeProps {
  employees: Employee[];
  movements: string[];
  currentStep?: number;
  movement: string;
}

export default function PreviewEmployee(props: PreviewEmployeeProps) {
  const { registerSubmit } = useEmployeeMovementContext();
  const { setMovementData } = useEmployeeMovementStore();

  useEffect(() => {
    const onHandleSubmit = async () => {
      const dataMap = await buildOldValues(props.employees);
      const movementData: CreateUpdateMovement = {
        movements: props.employees.map((emp) => {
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
                dateEffectivity: "",
                reason: "",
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
  }, [registerSubmit, props.employees]);

  return (
    <Stack className="w-full h-full">
      <Stack className="w-full h-[70%]">
        <Text fz={16} fw={600}>
          {camelCaseToTwoWordPascalCase(props.movements[0])}
        </Text>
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
          columns={[
            {
              accessor: "name",
              title: "Employee Code-Name",
              titleClassName: "text-sm",
              width: "300px",
              cellsClassName: "px-2 py-0",
              render: ({ code, name }) => {
                return (
                  <Flex className="items-center gap-2">
                    <span>
                      {code} - {upperCaseToCapitalize(name)}
                    </span>
                  </Flex>
                );
              },
            },
            ...(props.movements[0] === "regularization"
              ? [
                  {
                    accessor: "id",
                    title: "Current Employment Status",
                    titleClassName: "text-sm",
                    render: () => "Probationary",
                  },
                  {
                    accessor: "id",
                    title: "New Employment Status",
                    titleClassName: "text-sm",
                    render: () => "Regular",
                  },
                ]
              : []),

            ...(props.movements[0] === "promotion"
              ? [
                  {
                    accessor: "id",
                    title: "Current Position Level",
                    titleClassName: "text-sm",
                    render: () => "Managerial",
                  },
                  {
                    accessor: "id",
                    title: "New Position Level",
                    titleClassName: "text-sm",
                    render: () => "Supervisory",
                  },
                ]
              : []),

            ...(props.movements[0] === "salaryAdjusment"
              ? [
                  {
                    accessor: "id",
                    title: "Current Salary",
                    titleClassName: "text-sm",
                    render: () => "₱ 40,000",
                  },
                  {
                    accessor: "id",
                    title: "New Employment Status",
                    titleClassName: "text-sm",
                    render: () => "₱ 70,000",
                  },
                ]
              : []),
            {
              accessor: "id",
              title: "Reference Date",
              titleClassName: "text-sm",
              textAlign: "center",
            },
            {
              accessor: "id",
              title: "Remarks",
              titleClassName: "text-sm",
              textAlign: "center",
            },
          ]}
          records={props.employees}
          page={1}
          onPageChange={() => {}}
          totalRecords={256}
          recordsPerPage={15}
          paginationText={({ totalRecords }) => `${totalRecords} items found in (0.225) seconds`}
        />
      </Stack>
      <Stack className="w-full h-[70%]">
        <Text fz={16} fw={600}>
          {upperCaseToCapitalize(props.movements[1])}
        </Text>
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
          columns={[
            {
              accessor: "name",
              title: "Employee Code-Name",
              titleClassName: "text-sm",
              width: "300px",
              cellsClassName: "px-2 py-0",
              render: ({ code, name }) => {
                return (
                  <Flex className="items-center gap-2">
                    <span>
                      {code} - {upperCaseToCapitalize(name)}
                    </span>
                  </Flex>
                );
              },
            },
            ...(props.movements[1] === "promotion"
              ? [
                  {
                    accessor: "id",
                    title: "Current Position Level",
                    titleClassName: "text-sm",
                    render: () => "Managerial",
                  },
                  {
                    accessor: "id",
                    title: "New Position Level",
                    titleClassName: "text-sm",
                    render: () => "Supervisory",
                  },
                ]
              : []),
            ...(props.movements[1] === "salaryAdjusment"
              ? [
                  {
                    accessor: "id",
                    title: "Current Salary",
                    titleClassName: "text-sm",
                    render: () => "₱ 40,000",
                  },
                  {
                    accessor: "id",
                    title: "New Employment Status",
                    titleClassName: "text-sm",
                    render: () => "₱ 70,000",
                  },
                ]
              : []),
            {
              accessor: "id",
              title: "Reference Date",
              titleClassName: "text-sm",
              textAlign: "center",
            },
          ]}
          records={props.employees}
          page={1}
          onPageChange={() => {}}
          totalRecords={256}
          recordsPerPage={15}
          paginationText={({ totalRecords }) => `${totalRecords} items found in (0.225) seconds`}
        />
      </Stack>
    </Stack>
  );
}
