import { Flex, Text } from "@mantine/core";
import { IconCircleCheck, IconCircleMinus } from "@tabler/icons-react";

interface BadgeProps {
  status: boolean;
}

export function VerificationBadge({ status }: BadgeProps) {
  const isPosted = status === true;
  return (
    <Flex className="items-center gap-2">
      {isPosted ? <IconCircleCheck color="#1E8449" /> : <IconCircleMinus color="#969696" />}

      <Text className="text-[#6D6D6D] text-sm ">{isPosted ? "Verified" : "Not Verified"}</Text>
    </Flex>
  );
}
