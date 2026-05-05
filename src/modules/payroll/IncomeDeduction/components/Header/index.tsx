import { Flex, Text } from "@mantine/core";
import { Button } from "@shared/components";
import { ModalNames } from "@shared/assets/enums/Modal";
import { IconSquarePlus } from "@tabler/icons-react";
import { useIncomeDeductionStore } from "../../store";

interface HeaderProps {
  label: string;
}

export function Header({ label }: HeaderProps) {
  const { setOpenDialog } = useIncomeDeductionStore();
  return (
    <Flex className="items-center justify-between">
      <Text className="text-[#6D6D6D] font-semibold text-[22px]">{label}</Text>
      <Button variant="blue" leftSection={<IconSquarePlus />} onClick={() => setOpenDialog(ModalNames.NewRecord)}>
        New Record
      </Button>
    </Flex>
  );
}
