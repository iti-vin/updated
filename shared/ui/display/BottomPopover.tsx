import { ActionIcon, Button, Paper, Stack, Text } from "@mantine/core";
import { IconTrash, IconX, IconSelectAll, IconPencilMinus } from "@tabler/icons-react";

interface BottomPopoverProps {
  visible: boolean;
  selectedCount: number;
  onEdit?: () => void;
  onClose: () => void;
  onDelete?: () => void;
  onSelectAll?: () => void;
  onEditFields?: () => void;
}

export default function BottomPopover(props: BottomPopoverProps) {
  if (!props.visible) return null;

  return (
    <Paper
      shadow="sm"
      radius="md"
      withBorder
      className={`absolute bottom-4 left-1/2 -translate-x-1/2 w-auto bg-gray-700 text-white z-50`}>
      <Stack className="flex flex-row w-auto justify-between items-center gap-0" px="xs" py={3}>
        <div className="flex flex-row gap-2 h-full items-center pr-2">
          <Text fz={12} className="whitespace-nowrap">
            {props.selectedCount} selected
          </Text>
          <Text fz={15} className="text-center">
            |
          </Text>
        </div>

        <Button
          size="xs"
          variant="subtle"
          leftSection={<IconSelectAll size={16} />}
          color="gray.0"
          onClick={props.onSelectAll}
          classNames={{ label: "font-medium" }}>
          Select All
        </Button>
        <Button
          size="xs"
          variant="subtle"
          leftSection={<IconPencilMinus size={15} />}
          color="gray.0"
          onClick={props.onEditFields}
          classNames={{ label: "font-medium" }}>
          Edit fields
        </Button>

        {props.onEdit && (
          <Button
            size="xs"
            variant="subtle"
            leftSection={<IconPencilMinus size={15} />}
            onClick={props.onEdit}
            color="gray.0"
            // className="p-0"
            classNames={{ label: "font-medium" }}>
            Edit fields
          </Button>
        )}

        <Button
          size="xs"
          variant="subtle"
          leftSection={<IconTrash size={16} />}
          color="gray.0"
          onClick={props.onDelete}
          classNames={{ label: "font-medium" }}>
          Delete
        </Button>
        <ActionIcon variant="subtle" color="gray.0" onClick={props.onClose}>
          <IconX size={18} stroke={2} />
        </ActionIcon>
      </Stack>
    </Paper>
  );
}
