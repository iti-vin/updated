import { Flex, Text } from "@mantine/core";

interface ITimeKeepingCard {
  label: string;
  value: number | string;
}
export default function TimeKeepingCard({ label, value }: ITimeKeepingCard) {
  return (
    <Flex className="border border-[#CCCCCC] shadow-sm justify-between items-center rounded-lg w-full overflow-hidden">
      <Text className="text-[#6D6D6D] font-semibold text-base capitalize px-3 py-4 ">{label}</Text>
      <Text className="bg-[#969696] text-white font-medium text-xl py-4 px-3 w-1/6npm text-center">{value}</Text>
    </Flex>
  );
}
