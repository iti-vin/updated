import { Flex, SimpleGrid, Stack, Text } from "@mantine/core";
import { Button } from "@shared/components";
import { IconPencilMinus } from "@tabler/icons-react";
import { ReactNode } from "react";

interface Props {
  label: string;
  labelBtn?: string;
  iconBtn?: ReactNode;
  onClick?: () => void;
  children: ReactNode;
}

export function ContainerSection({
  labelBtn = "Edit",
  iconBtn = <IconPencilMinus size={20} color="var(--primary-blue)" />,
  ...props
}: Props) {
  return (
    <Stack className="border border-[var(--gray-border)] rounded-2xl p-6">
      <Flex className="justify-between">
        <Text children={props.label} className="text-[var(--dark-gray)] font-semibold text-[18px]" />
        {labelBtn && (
          <Button size="sm" variant="outlineBlue" children={labelBtn} leftSection={iconBtn} onClick={props.onClick} />
        )}
      </Flex>
      <SimpleGrid className="sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" children={props.children} />
    </Stack>
  );
}
