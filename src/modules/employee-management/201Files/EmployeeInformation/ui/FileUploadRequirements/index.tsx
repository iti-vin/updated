import { ChangeEvent, DragEvent, ReactNode, useRef, useState } from "react";
import {
  IconCaretDownFilled,
  IconCaretUpFilled,
  IconFileTypeDoc,
  IconFileTypeDocx,
  IconFileTypeJpg,
  IconFileTypePdf,
  IconFileTypePng,
  IconTrash,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { ActionIcon, Box, Flex, MantineSize, Select, Stack, Text } from "@mantine/core";
import { FileUploadDropzone } from "./FileUploadDropZone";
import { UseFormReturnType } from "@mantine/form";

interface RequirementItem {
  uploadedFile: File | null;
  type: string;
}

interface FormWithRequirements {
  Requirements: RequirementItem[];
}

interface Props<TForm extends FormWithRequirements> {
  multiple?: boolean;
  maxFiles?: number;
  accept?: string;
  onChange?: (files: File[]) => void;
  initialFiles?: File[];
  required?: boolean;
  lz?: MantineSize;
  label?: string;
  errors?: string | null | ReactNode;
  value?: File[];
  selectLabel?: string;
  selectPlaceholder: string;
  selectData: { label: string; value: string }[];
  form: UseFormReturnType<TForm>;
}

const labelSizes: Record<string, string> = {
  xs: "text-[0.78rem]",
  sm: "text-[0.84rem]",
  md: "text-[0.94rem]",
  lg: "text-[1rem]",
  xl: "text-[1.05rem]",
};

export function FileUploadRequirements<TForm extends FormWithRequirements>({
  multiple = true,
  maxFiles = 10,
  accept = ".pdf, .doc, .docx, .png, .jpg, .jpeg",
  onChange,
  initialFiles = [],
  value,
  required,
  lz = "xs",
  label,
  errors,
  form,
  selectLabel,
  selectData,
  selectPlaceholder,
}: Props<TForm>) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>(value || initialFiles);
  const [isDragging, setIsDragging] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const MAX_FILE_SIZE_MB = 25;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  const isFileTypeAccepted = (file: File, accept: string) => {
    if (!accept) return true;

    const acceptedTypes = accept.split(",").map((t) => t.trim().toLowerCase());

    return acceptedTypes.some((type) => {
      if (type.startsWith(".")) {
        return file.name.toLowerCase().endsWith(type);
      }
      return file.type === type || file.type.startsWith(type.replace("/*", ""));
    });
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      onChange?.(updated);
      return updated;
    });
  };

  const addUniqueFiles = (incoming: File[]) => {
    setSelectedFiles((prev) => {
      const existingKeys = new Set(prev.map((f) => f.name + f.size));
      const filtered = incoming.filter((f) => !existingKeys.has(f.name + f.size));
      return [...prev, ...filtered].slice(0, maxFiles);
    });
  };
  const [error, setError] = useState<string | null>("");

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const processFiles = (files: File[]) => {
    const validFiles: File[] = [];
    let errorMsg = "";

    files.forEach((file) => {
      if (!isFileTypeAccepted(file, accept)) {
        errorMsg += `Invalid file format. Drag and drop a file in one of the supported formats: ${accept}. `;
        return;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        errorMsg += `${file.name} exceeds ${MAX_FILE_SIZE_MB} MB limit. `;
      } else {
        validFiles.push(file);
      }
    });

    if (validFiles.length > 0) {
      const filesToAdd = multiple ? validFiles : validFiles.slice(0, 1);
      addUniqueFiles(filesToAdd);
      onChange?.(filesToAdd);
    }

    setError(errorMsg.trim() || null);
  };

  const handleFileChange = (fileList: File[]) => {
    setSelectedFiles(fileList);

    const updatedRequirements: RequirementItem[] = fileList.map((file, index) => ({
      uploadedFile: file,
      type: form.values.Requirements[index]?.type || "",
    }));

    form?.setFieldValue("Requirements" as never, updatedRequirements as never);

    onChange?.(fileList);
  };

  const getTotalSize = () => {
    const totalBytes = selectedFiles.reduce((acc, file) => acc + file.size, 0);
    return (totalBytes / (1024 * 1024)).toFixed(2);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    if (!e.dataTransfer.files) return;

    const filesArray = Array.from(e.dataTransfer.files);
    processFiles(filesArray);
  };

  const renderFileIcon = (file: File) => {
    if (file.type.startsWith("image/png")) {
      return <IconFileTypePng size={35} className="text-[var(--grayish)]" />;
    }
    if (file.type.startsWith("image/jpeg") || file.type.startsWith("image/jpg")) {
      return <IconFileTypeJpg size={35} className="text-[var(--grayish)]" />;
    }
    if (file.type === "application/pdf") {
      return <IconFileTypePdf size={35} className="text-[var(--grayish)]" />;
    }
    if (file.type.includes("word")) {
      return <IconFileTypeDocx size={35} className="text-[var(--grayish)]" />;
    }
    return <IconFileTypeDoc size={35} className="text-gray-400" />;
  };

  const formatSize = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

  const labelBaseClass = "font-medium text-[#6d6d6d] flex flex-row gap-1 mb-2";

  const dropZoneClasses = cn(
    "flex flex-col items-center justify-center border-2 border-dashed transition-all cursor-pointer w-full rounded-md text-center",
    isDragging ? "border-blue-500 bg-[var(--light-blue)]" : "hover:bg-[var(--light-blue)]",
    error || errors ? "border-red-500 bg-red-50" : "border-gray-300"
  );

  const fileUploadText = {
    action: {
      browse: "Browse",
    },

    instruction: {
      dragFiles: "Drop files here",
      dragDrop: "Drag & drop files or",
    },

    meta: {
      supported: "Supported formats",
      max: "Maximum:",
      file: "file",
      selectedFiles: "Selected files",
      outOf: "out of",
      totalSize: "Total size",
      totalFileSize: "25 MB total file size",
    },

    error: {
      invalidFormat: `Invalid file format. Drag and drop a file in one of the supported formats: ${accept}.`,
    },
  } as const;

  const fileSummaryText =
    selectedFiles.length > 0
      ? `${fileUploadText.meta.selectedFiles} ${selectedFiles.length} ${fileUploadText.meta.outOf} ${maxFiles}`
      : `${fileUploadText.meta.max} ${maxFiles} ${fileUploadText.meta.file}${maxFiles > 1 ? "s" : ""}`;

  const errorMessage = error || (typeof errors === "string" ? errors : null);

  return (
    <Box className="w-full">
      <input type="hidden" name="FileAttachment" />

      <input
        type="file"
        multiple={multiple}
        accept={accept}
        ref={fileInputRef}
        className="absolute w-0 h-0 opacity-0"
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          if (!e.target.files) return;
          const filesArray = Array.from(e.target.files);
          handleFileChange(filesArray);
        }}
      />

      <Text className={cn(labelBaseClass, labelSizes[lz])}>
        {label} {required && <p className="text-red-500">*</p>}
      </Text>

      {selectedFiles.length > 0 && selectedFiles.length < maxFiles && (
        <FileUploadDropzone
          isDragging={isDragging}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
          onBrowse={handleClick}
          accept={accept}
          fileSummaryText={fileSummaryText}
          totalSize={getTotalSize()}
          text={fileUploadText}
          className={dropZoneClasses + "p-4 min-h-[160px]"}
        />
      )}

      {selectedFiles.length > 0 ? (
        <Stack className="gap-4 mt-4">
          {selectedFiles.map((file, index) => (
            <Stack gap={0} key={file.name + file.size}>
              <Select
                variant="unstyled"
                label={selectLabel}
                placeholder={selectPlaceholder}
                data={selectData}
                className="w-1/3"
                value={form?.values.Requirements?.[index]?.type || ""}
                onChange={(value) => {
                  const updated = [...(form?.values.Requirements || [])];
                  updated[index] = {
                    ...updated[index],
                    type: value || "",
                  };
                  form?.setFieldValue("Requirements", updated as never);
                }}
                classNames={{
                  input: "text-[var(--dark-gray)] font-medium text-base",
                  options: "text-[var(--dark-gray)]",
                }}
                onDropdownOpen={() => setIsOpen(true)}
                onDropdownClose={() => setIsOpen(false)}
                rightSection={
                  isOpen ? (
                    <IconCaretUpFilled color="var(--dark-gray)" size={16} />
                  ) : (
                    <IconCaretDownFilled color="var(--dark-gray)" size={16} />
                  )
                }
              />

              <Flex className="flex flex-row justify-between items-center px-2 border border-[var(--gray)] rounded-lg bg-white">
                <Flex className="p-2 items-center gap-3 w-25">
                  {renderFileIcon(file)}
                  <Stack className="gap-1 w-auto">
                    <Text className="break-all text-sm text-[var(--dark-gray)] font-medium">{file.name}</Text>
                    <Text className="text-xs text-[var(--grayish)] font-medium">{formatSize(file.size)}</Text>
                  </Stack>
                </Flex>

                <ActionIcon
                  variant="transparent"
                  color="var(--dark-gray)"
                  size="md"
                  onClick={() => {
                    handleRemoveFile(index);
                    const updated = [...form.values.Requirements];
                    updated.splice(index, 1);
                    form?.setFieldValue("Requirements", updated as never);
                  }}
                  type="button">
                  <IconTrash size={24} />
                </ActionIcon>
              </Flex>
            </Stack>
          ))}
        </Stack>
      ) : (
        <FileUploadDropzone
          isDragging={isDragging}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
          onBrowse={handleClick}
          accept={accept}
          fileSummaryText={fileSummaryText}
          totalSize={getTotalSize()}
          text={fileUploadText}
          className={dropZoneClasses + " p-8"}
        />
      )}

      {errorMessage && (
        <Text size="sm" c="red" mt={4}>
          {errorMessage}
        </Text>
      )}
    </Box>
  );
}
