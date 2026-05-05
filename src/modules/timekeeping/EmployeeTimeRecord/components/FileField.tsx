import { Flex, Stack, Text } from "@mantine/core";
import { Button } from "@shared/components";
import { IconDownload, IconFile, IconTrash } from "@tabler/icons-react";
import { FileFieldType, FileFieldName } from "../constant";

interface FileFieldProps {
  label: string;
  value: string | undefined;
  mode?: FileFieldType;
  onValidate?: () => void;
  onDelete?: () => void;
  onDownload?: () => void;
}

export default function FileField({
  label,
  value,
  mode = FileFieldName.VIEW,
  onValidate,
  onDelete,
  onDownload,
}: FileFieldProps) {
  return (
    <Stack gap={8}>
      <Text className="text-[#6D6D6D] font-medium text-base">{label}</Text>

      <Flex className="items-center gap-4">
        <Flex className="border border-[#A8A8A8] rounded-lg shadow-sm p-4 justify-between items-center w-full">
          <Flex className="items-center gap-2">
            <IconFile color="#969696" />
            <Text className="text-[#6D6D6D] font-medium text-base">{value}</Text>
          </Flex>

          {mode === FileFieldName.DOWNLOAD && (
            <IconDownload color="#969696" className="cursor-pointer" onClick={onDownload} />
          )}

          {mode === FileFieldName.VALIDATE_TRASH && (
            <IconTrash color="#969696" className="cursor-pointer" onClick={onDelete} />
          )}
        </Flex>

        {mode === FileFieldName.VALIDATE_TRASH && (
          <Button variant="blue" onClick={onValidate}>
            Validate File
          </Button>
        )}

        {mode === FileFieldName.VALIDATE_DISABLED && (
          <Button variant="blue" disabled>
            Validating...
          </Button>
        )}
      </Flex>
    </Stack>
  );
}
