import { IconCloudUpload } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { regex } from "@shared/utils/sharedUtils";
import { Stack, Text } from "@mantine/core";

interface FileUploadDropzoneProps {
  isDragging: boolean;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnter: () => void;
  onDragLeave: () => void;
  onBrowse: () => void;

  accept: string;
  fileSummaryText: string;
  totalSize: string;

  text: {
    instruction: {
      dragFiles: string;
      dragDrop: string;
    };
    action: {
      browse: string;
    };
    meta: {
      supported: string;
      totalSize: string;
      totalFileSize: string;
    };
  };

  className?: string;
}

export function FileUploadDropzone({
  isDragging,
  onDrop,
  onDragOver,
  onDragEnter,
  onDragLeave,
  onBrowse,
  accept,
  fileSummaryText,
  totalSize,
  text,
  className,
}: FileUploadDropzoneProps) {
  return (
    <Stack
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      className={cn(
        "items-center justify-center border-2 border-dashed cursor-pointer rounded-md text-center",
        className
      )}>
      <IconCloudUpload stroke={1.5} size={80} className="text-[var(--primary-blue)]" />

      <Text className="text-base font-semibold flex flex-row gap-1 text-[var(--dark-gray)]">
        {isDragging ? text.instruction.dragFiles : text.instruction.dragDrop}
        {!isDragging && (
          <Text span onClick={onBrowse} className="underline text-[var(--primary-blue)] font-semibold">
            {text.action.browse}
          </Text>
        )}
      </Text>

      <Text className="text-[var(--dark-gray)] text-center text-sm mt-1 leading-relaxed">
        {text.meta.supported}: <span className="uppercase">{accept.replace(regex.removeDots, "")}</span> •{" "}
        {fileSummaryText} • {text.meta.totalFileSize} <br />
        {text.meta.totalSize}: {totalSize} MB
      </Text>
    </Stack>
  );
}
