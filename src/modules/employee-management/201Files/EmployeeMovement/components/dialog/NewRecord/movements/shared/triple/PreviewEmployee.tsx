import { PreviewEmployeeProps } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/types";
import { Flex, Stack, Text } from "@mantine/core";
import { Button, DataTable, Select, TextInput } from "@shared/components";
import { camelCaseToTwoWordPascalCase, upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import { IconRefresh, IconSearch } from "@tabler/icons-react";

export default function PreviewEmployee(props: PreviewEmployeeProps) {
  return (
    <Stack className="w-full h-full">
      <Text fz={16} fw={600}>
        {camelCaseToTwoWordPascalCase(props.movement)}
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
          ...(props.movement === "regularization"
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

          ...(props.movement === "promotion"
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

          ...(props.movement === "salaryAdjustment"
            ? [
                {
                  accessor: "id",
                  title: "Current Salary",
                  titleClassName: "text-sm",
                  render: () => "₱ 40,000",
                },
                {
                  accessor: "id",
                  title: "New Salary",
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
  );
}
