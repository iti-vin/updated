import { Box, Stack, Text } from "@mantine/core";
import Image from "./image.svg";
interface WipProps {
  label: string;
}
export default function Wip({ label }: WipProps) {
  return (
    <Stack className="w-full h-full justify-center items-center">
      <Text className="font-semibold text-2xl text-gray-600">{label}</Text>
      <Box className="w-1/4 ">
        <img src={Image} alt="" />
      </Box>
      <Text className="font-semibold text-xl text-gray-600">coming soon...</Text>
    </Stack>
  );
}
