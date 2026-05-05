import { Flex, Stack, Text } from "@mantine/core";
import { Button } from "@shared/components";
import { PencilLineIcon } from "lucide-react";
import { ReactNode } from "react";

interface Props {
  label: string;
  onClick?: () => void;
  children: ReactNode;
}
export function ProfileSectionContainer({ ...props }: Props) {
  return (
    <Stack className="w-full h-auto border border-[var(--border-light)] rounded-2xl p-6 gap-[30.5px]">
      <Flex className="items-center justify-between">
        <Text children={props.label} className="text-[var(--dark-gray)] font-semibold text-lg" />
        {props.onClick && (
          <Button
            variant="outlineBlue"
            size="sm"
            children="Edit"
            leftSection={<PencilLineIcon />}
            onClick={props.onClick}
          />
        )}
      </Flex>
      {props.children}
    </Stack>
  );
}
