import { Flex, Text } from "@mantine/core";
import { Button } from "@shared/components";
import { SquarePlus } from "lucide-react";

interface HeaderLabelWithButtonProps {
  label: string;
  onClick: () => void;
  btnLabel?: string;
}

export function HeaderLabelWithButton({ label, onClick, btnLabel = "Add" }: HeaderLabelWithButtonProps) {
  return (
    <Flex className="w-full" direction="row" align="center" justify="space-between">
      <Text fw={700} fz={18} c="#6d6d6d">
        {label}
      </Text>
      <Button size="xs" variant="outlineBlue" onClick={onClick} children={btnLabel} leftSection={<SquarePlus />} />
    </Flex>
  );
}
