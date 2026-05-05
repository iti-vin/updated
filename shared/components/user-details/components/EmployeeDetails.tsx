import { Box, Flex, SimpleGrid, Stack, Text } from "@mantine/core";
import ProfileImage from "@public/images/new_logoicon.png";
import StatusChip from "@shared/ui/display/StatusChip";
import { Button } from "@shared/components/button";
import { IconPencilMinus } from "@tabler/icons-react";
import { EditInformationModal } from "./Modal/EditInformationModal";
import { formatNonDefaultDate, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { InfoLabelValue } from "@/modules/employee-management/201Files/EmployeeInformation/ui";

interface Props {
  image: string;
  name: string;
  employmentStatus: string;
  code: string;
  accessNo: string;
  startDate: string;
  regularizationDate: string;
  endDate: string;
  designation: string;
  department: string;
  scheduler: string;
  reviewer: string;
  approver: string;
  onClick: () => void;
}
export function EmployeeDetails({ ...props }: Props) {
  return (
    <Flex className="w-full h-full gap-2 items-start border border-[var(--gray-border)] p-4 rounded-xl shadow-sm overflow-hidden">
      <Box className="items-center h-full justify-center">
        <img src={props.image || ProfileImage} alt="User Profile" className="w-[208px]" />
      </Box>
      <Stack className="justify-between w-full">
        <Flex className="flex flex-row justify-between items-center gap-2">
          <Flex className="flex flex-col items-start gap-2">
            <Text
              children={handleNameSuffixEmployee(props.name)}
              className="text-[var(--dark-gray)] font-semibold text-2xl whitespace-nowrap"
            />

            <StatusChip value={props.employmentStatus} />
          </Flex>
          <Button
            size="sm"
            variant="outlineBlue"
            leftSection={<IconPencilMinus />}
            children="Edit"
            onClick={props.onClick}
          />
        </Flex>

        <SimpleGrid className="grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5" spacing="md">
          <InfoLabelValue label="Employee Code" value={props.code} />
          <InfoLabelValue label="Access Number" value={props.accessNo} />
          <InfoLabelValue label="Start Date" value={formatNonDefaultDate(props.startDate)} />
          <InfoLabelValue label="Regularization Date" value={formatNonDefaultDate(props.regularizationDate)} />
          <InfoLabelValue label="End Date" value={formatNonDefaultDate(props.endDate)} />
          <InfoLabelValue label="Designation" value={toTitleCase(props.designation)} />
          <InfoLabelValue label="Department" value={toTitleCase(props.department)} />
          <InfoLabelValue label="Scheduler" value={handleNameSuffixEmployee(props.scheduler ?? "")} />
          <InfoLabelValue label="Reviewer" value={handleNameSuffixEmployee(props.reviewer ?? "")} />
          <InfoLabelValue label="Approver" value={handleNameSuffixEmployee(props.approver ?? "")} />
        </SimpleGrid>
      </Stack>

      <EditInformationModal />
    </Flex>
  );
}
