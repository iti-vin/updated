import { Flex, Text } from "@mantine/core";
import { Button } from "@shared/components";
import { IconPencilMinus } from "@tabler/icons-react";

interface ISection {
  label: string;
  onClick: () => void;
  edit?: boolean;
}
export default function SectionHeader({ label, onClick, edit = true }: ISection) {
  return (
    <Flex className="w-full justify-between">
      <Text className="text-[#6D6D6D] font-semibold text-[18px] capitalize">{label}</Text>
      {edit && (
        <Button
          children="Edit"
          variant="outlineBlue"
          size="sm"
          leftSection={<IconPencilMinus size={20} color="var(--primary-blue)" />}
          onClick={onClick}
        />
      )}
    </Flex>
  );
}
