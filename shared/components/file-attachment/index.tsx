import React, { ReactNode, useEffect, useRef, useState } from "react";
import {
  IconCloudUpload,
  IconFileTypeDoc,
  IconFileTypeDocx,
  IconFileTypeJpg,
  IconFileTypePdf,
  IconFileTypePng,
  IconTrash,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { ActionIcon, Box, Flex, Stack, Text } from "@mantine/core";
import { fieldErrorMessage } from "@shared/assets/data/error-messages.json";

export interface FileAttachmentProps {
  value?: File[];
  multiple?: boolean;
  maxFiles?: number;
  accept?: string;
  onChange?: (files: File[]) => void;
  required?: boolean;
  lz?: "xs" | "sm" | "md" | "lg" | "xl";
  label?: string;
  errors?: ReactNode;
  setFieldError?: (msg: string) => void;
  clearFieldError?: () => void;
  onInternalError?: (msg: string) => void;
}

const labelSizes: Record<string, string> = {
  xs: "text-[0.78rem]",
  sm: "text-[0.84rem]",
  md: "text-[0.94rem]",
  lg: "text-[1rem]",
  xl: "text-[1.05rem]",
};

export default function FileAttachment({
  value = [],
  multiple = true,
  maxFiles = 10,
  accept = ".pdf, .doc, .docx, .png, .jpg, .jpeg",
  onChange,
  required,
  lz = "xs",
  label,
  errors,
  setFieldError,
  clearFieldError,
}: FileAttachmentProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const MAX_FILE_SIZE_MB = 25;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  const handleClick = () => fileInputRef.current?.click();

  const isFileTypeAccepted = (file: File) => {
    const acceptedTypes = accept.split(",").map((t) => t.trim().toLowerCase());
    return acceptedTypes.some((type) => {
      if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
      return file.type === type || file.type.startsWith(type.replace("/*", ""));
    });
  };

  const validateFiles = (files: File[]) => {
    const errorMessage = fieldErrorMessage.attachment;
    let errorMsg = "";
    let filesToProcess = files;

    const available = maxFiles - value.length;
    if (files.length > available) {
      filesToProcess = files.slice(0, Math.max(available, 0));
      errorMsg = errorMessage.exceedLimit;
    }

    const validFiles: File[] = [];
    const existingTotalSize = value.reduce((acc, file) => acc + file.size, 0);
    let runningTotalSize = existingTotalSize;

    for (const file of filesToProcess) {
      if (!isFileTypeAccepted(file)) {
        errorMsg = errorMessage.notSupported;
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        errorMsg = errorMessage.maximum;
        continue;
      }
      runningTotalSize += file.size;
      if (runningTotalSize > MAX_FILE_SIZE_BYTES) {
        errorMsg = errorMessage.maximum;
        break;
      }
      validFiles.push(file);
    }

    return { validFiles, errorMsg };
  };

  const handleFilesUpdate = (incomingFiles: File[]) => {
    let updatedFiles: File[];
    if (multiple) {
      const existingKeys = new Set(value.map((f) => f.name + f.size));
      updatedFiles = [...value, ...incomingFiles.filter((f) => !existingKeys.has(f.name + f.size))].slice(0, maxFiles);
    } else {
      updatedFiles = incomingFiles.slice(0, 1);
    }
    onChange?.(updatedFiles);
  };

  const handleValidationResult = (validFiles: File[], errorMsg: string) => {
    if (errorMsg && validFiles.length > 0) {
      setError(errorMsg);
      setFieldError?.(errorMsg);
      handleFilesUpdate(validFiles);
      return;
    }

    if (errorMsg) {
      setError(null);
      setFieldError?.(errorMsg);
      return;
    }

    setError(null);
    clearFieldError?.();
    handleFilesUpdate(validFiles);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    const { validFiles, errorMsg } = validateFiles(files);
    handleValidationResult(validFiles, errorMsg);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    const { validFiles, errorMsg } = validateFiles(files);
    handleValidationResult(validFiles, errorMsg);
  };

  const handleRemoveFile = (index: number) => {
    const updatedFiles = value.filter((_, i) => i !== index);
    onChange?.(updatedFiles);
    setError(null);
  };

  const renderFileIcon = (file: File) => {
    const ext = file.name.split(".").pop()?.toLowerCase();

    if (ext === "png") return <IconFileTypePng size={35} color="var(--dark-gray)" />;
    if (ext === "jpg" || ext === "jpeg") return <IconFileTypeJpg size={35} color="var(--dark-gray)" />;
    if (ext === "pdf") return <IconFileTypePdf size={35} color="var(--dark-gray)" />;
    if (ext === "docx") return <IconFileTypeDocx size={35} color="var(--dark-gray)" />;
    if (ext === "doc") return <IconFileTypeDoc size={35} color="var(--dark-gray)" />;

    return <IconFileTypeDoc size={35} color="var(--dark-gray)" />;
  };

  const formatSize = (bytes: number) => {
    if (!bytes || bytes <= 0) return "No File Size";
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };

  const labelBaseClass = "font-medium text-[#6d6d6d] flex flex-row gap-1 mb-2";

  useEffect(() => {
    if (value.length === 0) {
      setError(null);
    }
  }, [value]);

  const displayError = error || errors;

  const dropZoneClasses = cn(
    "flex flex-col items-center justify-center border-2 border-dashed transition-all cursor-pointer w-full rounded-md text-center",
    isDragging ? "border-blue-500 bg-[var(--light-blue)]" : "hover:bg-[var(--light-blue)]",
    displayError ? "border-red-500 bg-red-50" : "border-gray-300"
  );

  return (
    <Box className="w-full">
      <input
        type="file"
        multiple={multiple}
        accept={accept}
        ref={fileInputRef}
        className="absolute w-0 h-0 opacity-0 text-[16px]"
        onChange={handleFileChange}
      />
      <Text className={cn(labelBaseClass, labelSizes[lz])}>
        {label} {required && <span className="text-red-500">*</span>}
      </Text>

      {value.length != 10 && (
        <div
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
          className={dropZoneClasses + " p-4 min-h-[160px]"}>
          <IconCloudUpload stroke={1.5} size={80} className="text-[#559cda]" />
          <h1 className="text-base font-medium flex flex-row gap-1 text-[#6d6d6d]">
            {isDragging ? "Drop files here" : "Click to upload or drag & drop files here"}
          </h1>
          <div className="text-[var(--dark-gray)] text-center text-sm mt-1">
            Supported formats: {accept.replace(/\./g, "")} <br />
            Maximum: {maxFiles} files • {MAX_FILE_SIZE_MB} MB
          </div>
        </div>
      )}

      {displayError && <p className="text-sm text-red-500 mt-1">{displayError}</p>}

      {value.length > 0 && (
        <Stack className="gap-2 mt-4">
          {value.map((file, index) => (
            <Flex
              key={index}
              className="flex flex-row justify-between border-[1px] items-center px-2 rounded-md bg-white">
              <Flex className="p-2 items-center gap-2 w-25">
                <Stack>{renderFileIcon(file)}</Stack>

                <Stack className="gap-1 w-auto">
                  <Text className="text-[var(--dark-gray)] break-all text-sm">{file.name}</Text>
                  <Text className="text-[var(--dark-gray)] text-xs">
                    {file.size <= 0 ? "No File Size" : formatSize(file.size)}
                  </Text>
                </Stack>
              </Flex>
              <ActionIcon variant="transparent" size="md" onClick={() => handleRemoveFile(index)}>
                <IconTrash size={24} color="var(--dark-gray)" />
              </ActionIcon>
            </Flex>
          ))}
        </Stack>
      )}
    </Box>
  );
}
