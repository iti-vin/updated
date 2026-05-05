import { Box, Flex, List, Stack, Text } from "@mantine/core";
import { IconExclamationCircleFilled } from "@tabler/icons-react";
import { ReactNode, useMemo } from "react";
import { useAllRequestDateFiledEmployee, useMyRequestDateFiled } from "../api/query";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { alertMessages, alertTitle } from "shared/assets/data/change-schedule.json";
import { formatName } from "@shared/utils/sharedUtils";
import { StatusName } from "@shared/assets/enums/Modal";

export const FormName = {
  Edit: "edit-request",
  NewRequest: "new-request",
  OnBehalf: "on-behalf-request",
} as const;

export type FormType = (typeof FormName)[keyof typeof FormName];

interface Props {
  icon?: ReactNode;
  label?: string;
  dateFrom: string | null;
  dateTo: string | null;
  form: FormType;
  employeeId?: number | null;
}

const normalize = (date: string) => {
  const dateFiled = new Date(date);
  dateFiled.setHours(0, 0, 0, 0);
  return dateFiled.getTime();
};

function hasDateRangeOverlap(newFrom: string, newTo: string, existingFrom: string, existingTo: string): boolean {
  const start = normalize(newFrom);
  const end = normalize(newTo);
  const exStart = normalize(existingFrom);
  const exEnd = normalize(existingTo);

  return start <= exEnd && end >= exStart;
}

export function ToastAlert({
  icon = <IconExclamationCircleFilled color="var(--orange-alert)" />,
  label = alertTitle.warning,
  form = FormName.NewRequest,
  ...props
}: Props) {
  const { data: myRequest } = useMyRequestDateFiled();
  const { data: allRequest } = useAllRequestDateFiledEmployee();

  const requestItems = form === FormName.OnBehalf ? allRequest?.items : myRequest?.items;

  const overlappingItems = useMemo(() => {
    const filtered =
      requestItems?.filter((item) => {
        if (!props.dateFrom || !props.dateTo) return false;

        const isApproved = item.filing.filingStatus.name === StatusName.Approved;

        const matchesEmployee =
          form === FormName.OnBehalf ? props.employeeId != null && item.id === props.employeeId : true;
        return (
          isApproved &&
          matchesEmployee &&
          hasDateRangeOverlap(
            props.dateFrom,
            props.dateTo,
            item.filing.dateFiled.dateFrom,
            item.filing.dateFiled.dateTo
          )
        );
      }) ?? [];

    const seen = new Map<string, (typeof filtered)[number]>();
    filtered.forEach((item) => {
      const key = `${item.filing.dateFiled.dateFrom}_${item.filing.dateFiled.dateTo}`;
      if (!seen.has(key)) seen.set(key, item);
    });

    return Array.from(seen.values());
  }, [requestItems, props.dateFrom, props.dateTo, props.employeeId]);

  if (overlappingItems.length === 0) return null;

  const employeeName = form === FormName.OnBehalf ? overlappingItems[0].name : null;

  return (
    <Box className="overflow-hidden rounded-lg">
      <Flex className="overflow-hidden w-full p-4 border-l-8 border-[var(--orange-alert)] bg-[var(--light-orange-alert)]">
        <Stack gap={8}>
          <Flex gap={8}>
            {icon}
            <Text children={label} className="text-[var(--dark-gray)] font-semibold" />
          </Flex>
          <Stack gap={0} pl={40}>
            <Text
              className="text-[var(--dark-gray)] text-sm"
              children={
                form === FormName.OnBehalf
                  ? `${formatName(employeeName)} ${alertMessages.overlapDateOnBehalf}`
                  : alertMessages.overlapDate
              }
            />
            <List listStyleType="disc" size="sm" pl={24}>
              {overlappingItems.map((item, index) => {
                const dateFrom = DateTimeUtils.getIsoDateWord(item.filing.dateFiled.dateFrom);
                const dateTo = DateTimeUtils.getIsoDateWord(item.filing.dateFiled.dateTo);

                return (
                  <List.Item
                    key={index}
                    children={AbbreviatedMonthDateRange(dateFrom, dateTo)}
                    className="text-[var(--dark-gray)]"
                  />
                );
              })}
            </List>
          </Stack>
        </Stack>
      </Flex>
    </Box>
  );
}
