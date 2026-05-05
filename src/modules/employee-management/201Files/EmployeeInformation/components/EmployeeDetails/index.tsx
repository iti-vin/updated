import { Box, Flex, Progress, SimpleGrid, Stack, Text } from "@mantine/core";
import ProfileImage from "@public/images/new_logoicon.png";
import StatusChip from "@shared/ui/display/StatusChip";
import { Button } from "@shared/components/button";
import { IconArrowRight, IconPencilMinus } from "@tabler/icons-react";
import { formatNonDefaultDate, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { InfoLabelValue } from "@/modules/employee-management/201Files/EmployeeInformation/ui";
import { EditInformationModal } from "@shared/components/user-details/components/Modal/EditInformationModal";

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
  isComplete: boolean;
  progress: number;
  incompleteStep: string;
  onContinue?: () => void;
}

function EmployeName({ name }: { name: string }) {
  return (
    <Text
      children={handleNameSuffixEmployee(name)}
      className="text-[var(--dark-gray)] font-semibold lg:text-xl 2xl:text-2xl whitespace-nowrap"
    />
  );
}

function EmployeeDetailsProgress({
  label,
  value,
  step,
  onContinue,
}: {
  label: string;
  value: number;
  step: string;
  onContinue?: () => void;
}) {
  return (
    <Flex className="gap-4">
      <Stack className="w-3/4">
        <Flex className="justify-between">
          <Text children={label} className="text-[var(--dark-gray)] font-semibold text-sm capitalize" />
          <Text children={`${value}%`} className="text-[var(--dark-gray)] font-semibold text-sm capitalize" />
        </Flex>

        <Stack className="gap-2">
          <Progress value={value} />
          <Text children={step} className="text-[var(--dark-gray)] text-xs capitalize" />
        </Stack>
      </Stack>

      <Button size="xs" variant="blue" rightSection={<IconArrowRight />} children="Continue" onClick={onContinue} />
    </Flex>
  );
}

export function EmployeeDetails({ ...props }: Props) {
  return (
    <Flex className="w-full min-h-fit flex-col lg:flex-row gap-4  items-start border border-[var(--gray-border)] p-4 rounded-xl shadow-sm overflow-hidden">
      <Box className="w-full items-center h-full justify-center hidden xl:flex max-w-[208px]">
        <img src={props.image || ProfileImage} alt="User Profile" className="max-w-[180px]" />
      </Box>
      <Stack className="w-full h-full gap-[46px]">
        <SimpleGrid className="w-full grid-cols-1 xl:grid-cols-3">
          <Flex className="items-start gap-5 xl:col-span-2">
            <Box className="rounded-[10.53px] overflow-hidden w-1/4 lg:w-1/5 xl:hidden">
              <img src={props.image || ProfileImage} alt="User Profile" />
            </Box>
            <Stack className="w-full gap-0 xl:flex-row xl:gap-4">
              <EmployeName name={props.name} />
              <Flex className="w-1/2">
                <StatusChip value={props.employmentStatus} />
              </Flex>
            </Stack>
          </Flex>

          {!props.isComplete ? (
            <EmployeeDetailsProgress
              label="Employee Details"
              value={props.progress}
              step={props.incompleteStep}
              onContinue={props.onContinue}
            />
          ) : (
            <Flex className="w-full justify-end">
              <Button
                size="sm"
                variant="outlineBlue"
                leftSection={<IconPencilMinus />}
                children="Edit"
                onClick={props.onClick}
              />
            </Flex>
          )}
        </SimpleGrid>

        <SimpleGrid className="w-full grid-cols-2  lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5" spacing="md">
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
