import { Flex, Group, List, Stack, Text } from "@mantine/core";
import { IconCircleXFilled, IconExclamationCircleFilled, IconInfoCircleFilled } from "@tabler/icons-react";
import { ReactNode } from "react";

type ErrorNotificationProps = {
  errors: string | string[] | null;
  status?: "warning" | "danger" | "note";
  message?: string | null;
};

export default function ErrorNotification({ errors, status = "danger", message = "Note" }: ErrorNotificationProps) {
  if (!errors) return null;

  const isMultiple = Array.isArray(errors);

  const sourceColor: Record<typeof status, any> = {
    danger: { bg: "#FFF1F0", color: "#FF4B34", border: "#FF4B34" },
    warning: { bg: "#FFF4E5", color: "#FFA11F", border: "#FFA11F" },
    note: { bg: "#EBF6FA", color: "#559cda", border: "#559cda" },
  };

  const colors = sourceColor[status];
  const sourceIcon: Record<typeof status, ReactNode> = {
    warning: <IconExclamationCircleFilled color={colors.color} />,
    danger: <IconCircleXFilled color={colors.color} />,
    note: <IconInfoCircleFilled color={colors.color} />,
  };

  return (
    <Stack
      bg={colors.bg}
      styles={{ root: { borderLeft: `8px solid ${colors.border}` } }}
      className="w-full rounded-lg p-4">
      <Group align="flex-start" className="flex flex-col gap-2">
        <Flex gap={20}>
          {sourceIcon[status]}
          <Text className="text-[#6d6d6d] font-semibold">{message}</Text>
        </Flex>

        <Flex direction="column" px={45}>
          <Text className="text-[#6d6d6d] font-semibold" fw={500}>
            {isMultiple
              ? `${errors.length} error${errors.length > 1 ? "s" : ""} prevented this request from being submitted:`
              : errors}
          </Text>

          {isMultiple && (
            <List listStyleType="disc" size="sm" pl={24} className={`text-[${colors.color}]`}>
              {errors.map((err, idx) => (
                <List.Item key={idx}>{err}</List.Item>
              ))}
            </List>
          )}
        </Flex>
      </Group>
    </Stack>
  );
}
