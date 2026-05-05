import { Box, Flex, Text } from "@mantine/core";
import { IconSquarePlus } from "@tabler/icons-react";

interface ButtonProps {
  label: string;
  onClick: () => void;
}
export function AddButton({ label, onClick }: ButtonProps) {
  return (
    <Flex justify="left">
      <Box className="flex items-center gap-2 px-5 py-2 group cursor-pointer" onClick={onClick}>
        <IconSquarePlus className="text-[#559CDA] group-hover:text-[#559cdab0]" />
        <Text children={label} className="text-[#559CDA] group-hover:text-[#559cdab0] font-semibold text-xs" />
      </Box>
    </Flex>
  );
}
