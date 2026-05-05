import { Flex, Text } from "@mantine/core";
import { Button } from "@shared/components";
import { IconSquarePlus, IconUpload } from "@tabler/icons-react";
import { useEmployeeTimeRecordStore } from "../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useBatchUploadStore } from "@shared/components/modals/batch-upload/store";

interface HeaderProps {
  label: string;
}
export default function Header({ label }: HeaderProps) {
  const { setOpenDialog } = useEmployeeTimeRecordStore();
  const { setOpenBatchUpload } = useBatchUploadStore();
  return (
    <Flex className="items-center justify-between">
      <Text className="text-xl font-semibold text-[#6d6d6d]">{label}</Text>
      <Flex className="gap-4">
        <Button variant="outlineBlue" leftSection={<IconUpload />} onClick={() => setOpenBatchUpload(true)}>
          Batch Upload
        </Button>
        <Button variant="blue" leftSection={<IconSquarePlus />} onClick={() => setOpenDialog(ModalNames.New)}>
          New Request
        </Button>
      </Flex>
    </Flex>
  );
}
