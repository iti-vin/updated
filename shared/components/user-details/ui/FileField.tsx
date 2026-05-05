import { Flex, Stack, Text, ActionIcon } from "@mantine/core";
import { IconFileText, IconTrash } from "@tabler/icons-react";

interface IFileField {
  label?: string;
  name: string;
  onClick: () => void;
  variant?: "view" | "form";
  onDelete?: () => void;
}

export default function FileField({ label, name, onClick, variant = "view", onDelete }: IFileField) {
  return (
    <Stack gap={10}>
      <Text className="text-[#6D6D6D] font-medium text-base">{label}</Text>

      <Flex
        onClick={onClick}
        className={`justify-between items-center border border-[#A8A8A8] rounded-[10.67px] p-4 shadow-sm gap-4 cursor-pointer ${variant === "form" ? "bg-white" : "bg-[#EEEEEE]"}`}>
        <Flex className="items-center gap-4">
          <IconFileText color="#A8A8A8" stroke={1.5} />
          <Text className="text-[#6D6D6D] font-medium text-sm">File: {name}</Text>
        </Flex>

        {variant === "form" && onDelete && (
          <ActionIcon
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="bg-white hover:bg-white">
            <IconTrash color="#6D6D6D" />
          </ActionIcon>
        )}
      </Flex>
    </Stack>
  );
}
