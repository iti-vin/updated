import { Flex, Text } from "@mantine/core";
import { IconFileText, IconTrash } from "@tabler/icons-react";

interface FileAttachmentProps {
  label: string;
  fileName?: string;
  fileSize?: string;
  onClick?: () => void;
  removeOnClick?: () => void;
}

export function FileAttachmentField({ label, fileName, fileSize, removeOnClick }: FileAttachmentProps) {
  return (
    <Flex direction="column" gap={5} className="w-full">
      <Text className="text-[#6D6D6D] font-medium text-[14px]">{label}</Text>
      <Flex className="justify-between items-center border border-[#A8A8A8] rounded-[10.67px] p-3 shadow-sm gap-4 bg-[#EEEEEE]">
        <Flex className="items-center gap-4">
          <IconFileText color="#A8A8A8" stroke={1.5} size={30} />
          <Flex direction="column">
            <Text className="text-[#6D6D6D] font-medium text-[12px]">
              {fileName ? `File: ${fileName}` : "No file found."}
            </Text>
            {fileSize && <Text className="text-[#6D6D6D] font-medium text-[10px]">Size: {fileSize}</Text>}
          </Flex>
        </Flex>
        {removeOnClick && <IconTrash color="var(--dark-gray)" className="cursor-pointer" onClick={removeOnClick} />}
      </Flex>
    </Flex>
  );
}
