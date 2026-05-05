import { Flex, Text } from "@mantine/core";
import { IconFileSad } from "@tabler/icons-react";

export default function NoFileFound() {
  return (
    <Flex className="items-center border border-[#A8A8A8] rounded-[10.67px] p-4 bg-[#EEEEEE] shadow-sm gap-4">
      <IconFileSad color="#A8A8A8" stroke={1.8} size={25} />
      <Text className="text-[#6D6D6D] font-medium text-sm">No File Found</Text>
    </Flex>
  );
}
