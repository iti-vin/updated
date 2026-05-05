import { Flex, Text } from "@mantine/core";
import { Button } from "@shared/components";
import { IconSquarePlus } from "@tabler/icons-react";
import { usePayrollParameterStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";

interface HeaderProps {
  label: string;
}
export default function Header({ label }: HeaderProps) {
  const { setOpenDialog } = usePayrollParameterStore();
  return (
    <Flex className="items-center justify-between">
      <Text className="text-xl font-semibold text-[#6d6d6d]">{label}</Text>
      <Flex className="gap-4">
        <Button variant="blue" leftSection={<IconSquarePlus />} onClick={() => setOpenDialog(ModalNames.New)}>
          New Record
        </Button>
      </Flex>
    </Flex>
  );
}
