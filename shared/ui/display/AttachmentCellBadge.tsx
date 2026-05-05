import { Flex } from "@mantine/core";
import { IconPaperclip } from "@tabler/icons-react";

interface Props {
  value?: string;
  onClick: () => void;
}

export function AttachmentCellBadge({ value, onClick }: Props) {
  const files = (() => {
    if (!value) return null;
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  })();

  const display = files?.length ? `${files.length} File` : "No File";

  return (
    <Flex
      className="items-center gap-1 hover:scale-105"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}>
      <IconPaperclip size={16} />
      <p>{display}</p>
    </Flex>
  );
}
