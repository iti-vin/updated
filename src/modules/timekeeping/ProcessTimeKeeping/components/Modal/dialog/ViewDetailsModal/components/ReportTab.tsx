import { Container } from "@shared/components/container";
import { Flex, ScrollArea, SimpleGrid, Stack, Text } from "@mantine/core";
import { RadioField } from "../../../../ui/RadioField";
import { useProcessTkStore } from "@/modules/timekeeping/ProcessTimeKeeping/store";
import { Button, Select } from "@shared/components";
import { Table } from "@shared/components/user-details/ui/Table";
import { IconDownload, IconEye, IconTrash } from "@tabler/icons-react";
import FilterPill from "@shared/components/pill/FilterPill";

interface ViewRecordProps {
  status?: string;
  datePosted?: string;
}

export function ReportTab({ status, datePosted }: ViewRecordProps) {
  const {
    checkedDetailed,
    setCheckedDetailed,
    checkedSummary,
    setCheckedSummary,
    selectedDetailedOption,
    setSelectedDetailedOption,
  } = useProcessTkStore();

  const records = [
    {
      filterBy: "Branch",
      filterValue: <FilterPill children="All" onRemove={() => {}} />,

      action: <IconTrash color="#6D6D6D" stroke={1.5} size={20} />,
    },
    {
      filterBy: "Division",
      filterValue: <FilterPill children="All" onRemove={() => {}} />,
      action: <IconTrash color="#6D6D6D" stroke={1.5} size={20} />,
    },
    {
      filterBy: "Department",
      filterValue: <FilterPill children="All" onRemove={() => {}} />,
      action: <IconTrash color="#6D6D6D" stroke={1.5} size={20} />,
    },
    {
      filterBy: "Employee",
      filterValue: <FilterPill children="All" onRemove={() => {}} />,
      action: <IconTrash color="#6D6D6D" stroke={1.5} size={20} />,
    },
  ];
  return (
    <Container label="Report">
      <Stack gap={2}>
        <Text children="Options" className="text-[#6D6D6D] font-semibold text-base" />
        <SimpleGrid className="gap-4 grid-cols-2">
          <RadioField
            label="Detailed"
            checked={checkedDetailed}
            onToggle={setCheckedDetailed}
            status={status}
            datePosted={datePosted}
            size="md"
          />
          <Select
            key={checkedSummary ? "summary" : "detailed"}
            placeholder="Select an option"
            disabled={checkedSummary}
            value={selectedDetailedOption || ""}
            onChange={(value) => setSelectedDetailedOption(value || "")}
            data={[
              { value: "detailedReport", label: "Detailed Report" },
              { value: "detailedReportGroupByDivision", label: "Detailed Report Grouped by Division" },
              { value: "detailedReportGroupByDepartment", label: "Detailed Report Grouped by Department" },
            ]}
            size="md"
          />

          <RadioField
            label="Summary"
            checked={checkedSummary}
            onToggle={setCheckedSummary}
            status={status}
            datePosted={datePosted}
            size="md"
          />
        </SimpleGrid>
      </Stack>
      <Stack gap={2}>
        <Text children="Options" className="text-[#6D6D6D] font-semibold text-base" />
        <ScrollArea>
          <Table
            variant="form"
            records={records}
            noRecordsText="No education record found."
            columns={[
              { accessor: "filterBy", title: "Filter by" },
              { accessor: "filterValue", title: "Filter Value" },
              { accessor: "action", title: "Action" },
            ]}
            onClick={() => {}}
            label="Add Fllter"
          />
        </ScrollArea>
      </Stack>
      <Flex className="gap-4 justify-end">
        <Button variant="outlineBlue" children="Download Excel" leftSection={<IconDownload />} />
        <Button variant="outlineBlue" children="View PDF" leftSection={<IconEye />} />
      </Flex>
    </Container>
  );
}
