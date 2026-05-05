import { Box } from "@mantine/core";

interface Props {
  src: string;
}
export function ProfileAvatar({ src }: Props) {
  return (
    <Box className="bg-yellow-50 rounded-[10.53px] overflow-hidden">
      <img src={src} className="w-[180px] h-[180px]" />
    </Box>
  );
}
