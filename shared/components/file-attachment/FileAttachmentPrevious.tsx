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
import { useSetTimer } from "@shared/utils/SetTimer";

export interface FileAttachmentProps {
  multiple?: boolean;
  maxFiles?: number;
  accept?: string;
  onChange?: (files: File[]) => void;
  initialFiles?: File[];
  required?: boolean;
  lz?: "xs" | "sm" | "md" | "lg" | "xl";
  label?: string;
  errors?: ReactNode;
  value?: File[];
}

const labelSizes: Record<string, string> = {
  xs: "text-[0.78rem]",
  sm: "text-[0.84rem]",
  md: "text-[0.94rem]",
  lg: "text-[1rem]",
  xl: "text-[1.05rem]",
};

export default function FileAttachment({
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
}: FileAttachmentProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>(value || initialFiles);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const MAX_FILE_SIZE_MB = 25;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  useEffect(() => {
    if (onChange) {
      onChange(selectedFiles);
    }
  }, [selectedFiles, onChange]);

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
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setError(null);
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

  const validateFiles = (files: File[]) => {
    const validFiles: File[] = [];
    let errorMsg = "";

    files.forEach((file) => {
      if (!isFileTypeAccepted(file, accept)) {
        errorMsg =
          "Invalid file format. Drag and drop a file in one of the supported formats: .doc, .jpg, .png, or .pdf.";
        return;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        errorMsg = `${file.name} exceeds ${MAX_FILE_SIZE_MB} MB limit.`;
        return;
      }

      validFiles.push(file);
    });

    return { validFiles, errorMsg };
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);
    const { validFiles, errorMsg } = validateFiles(files);

    if (errorMsg) {
      setError(errorMsg);
      return;
    }

    setError(null);

    if (!multiple) {
      addUniqueFiles(validFiles.slice(0, 1));
    } else {
      addUniqueFiles(validFiles);
    }
  };

  // const getTotalSize = () => {
  //   const totalBytes = selectedFiles.reduce((acc, file) => acc + file.size, 0);
  //   return (totalBytes / (1024 * 1024)).toFixed(2); // MB
  // };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (!e.dataTransfer.files) return;

    const files = Array.from(e.dataTransfer.files);
    const { validFiles, errorMsg } = validateFiles(files);

    if (validFiles.length > 0) {
      addUniqueFiles(validFiles);
      onChange?.(validFiles);
    }

    if (errorMsg) {
      setError(errorMsg);
    } else {
      setError(null);
    }

    if (!multiple) {
      addUniqueFiles(validFiles.slice(0, 1));
    } else {
      addUniqueFiles(validFiles);
    }
  };

  const renderFileIcon = (file: File) => {
    if (file.type.startsWith("image/png")) {
      return <IconFileTypePng size={35} className="text-gray-600" />;
    }
    if (file.type.startsWith("image/jpeg") || file.type.startsWith("image/jpg")) {
      return <IconFileTypeJpg size={35} className="text-gray-600" />;
    }
    if (file.type === "application/pdf") {
      return <IconFileTypePdf size={35} className="text-gray-600" />;
    }
    if (file.type.includes("word")) {
      return <IconFileTypeDocx size={35} className="text-gray-600" />;
    }
    return <IconFileTypeDoc size={35} className="text-gray-400" />;
  };

  const formatSize = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

  const labelBaseClass = "font-medium text-[#6d6d6d] flex flex-row gap-1 mb-2";
  const displayError = error || errors;

  const dropZoneClasses = cn(
    "flex flex-col items-center justify-center border-2 border-dashed transition-all cursor-pointer w-full rounded-md text-center",
    isDragging ? "border-blue-500 bg-[var(--light-blue)]" : "hover:bg-[var(--light-blue)]",
    displayError ? "border-red-500 bg-red-50" : "border-gray-300"
  );

  useSetTimer(() => setError(null), error != "");

  return (
    <Box className="w-full">
      <input type="hidden" name="FileAttachment" />
      <input
        type="file"
        multiple={multiple}
        accept={accept}
        ref={fileInputRef}
        className="absolute w-0 h-0 opacity-0"
        onChange={handleFileChange}
      />
      <Text className={cn(labelBaseClass, labelSizes[lz])}>
        {label} {required && <p className="text-red-500">*</p>}
      </Text>
      {selectedFiles.length > 0 && selectedFiles.length < maxFiles && (
        <div className="flex flex-col gap-0">
          <div
            onClick={handleClick}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onDragEnter={() => setIsDragging(true)}
            onDragLeave={() => setIsDragging(false)}
            className={dropZoneClasses + " p-4 min-h-[160px]"}>
            <IconCloudUpload stroke={1.5} size={80} className="text-[#559cda]" />
            <h1 className="text-base font-medium flex flex-row gap-1">
              {isDragging ? "Drop files here" : "Click to upload or drag & drop files here"}
            </h1>
            <div className="text-[#90979f] text-center text-sm mt-1">
              Supported formats: {accept.replace(/\./g, "")} <br />
              Maximum: {maxFiles} files • {MAX_FILE_SIZE_MB} MB <br />
            </div>
          </div>
          {displayError && <p className="text-sm text-red-500 mt-1">{displayError}</p>}
        </div>
      )}
      {selectedFiles.length > 0 ? (
        <Stack className="gap-2 mt-4">
          {selectedFiles.map((file, index) => (
            <Flex
              key={index}
              className="flex flex-row justify-between border-[1px] items-center px-2 rounded-md bg-white">
              <Flex className="p-2 items-center gap-2 w-25">
                {renderFileIcon(file)}
                <Stack className="gap-1 w-auto">
                  <Text className="break-all text-sm">{file.name}</Text>
                  <Text className="text-xs">{formatSize(file.size)}</Text>
                </Stack>
              </Flex>

              <ActionIcon
                variant="transparent"
                color="var(--red)"
                size="md"
                onClick={() => handleRemoveFile(index)}
                type="button">
                <IconTrash size={24} />
              </ActionIcon>
            </Flex>
          ))}
        </Stack>
      ) : (
        <div className="flex flex-col gap-0">
          <div
            onClick={handleClick}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onDragEnter={() => setIsDragging(true)}
            onDragLeave={() => setIsDragging(false)}
            className={dropZoneClasses + " p-8"}>
            <IconCloudUpload stroke={1.5} size={80} className="text-[#559cda]" />
            <h1 className="text-base font-medium flex flex-row gap-1">
              {isDragging ? "Drop files here" : "Click to upload or drag & drop files here"}
            </h1>
            <div className="text-[#90979f] text-center text-sm mt-1">
              Supported formats: {accept.replace(/\./g, "")} <br />
              Maximum: {maxFiles} files • {MAX_FILE_SIZE_MB} MB <br />
            </div>
          </div>

          {displayError && <p className="text-sm text-red-500 mt-1">{displayError}</p>}
        </div>
      )}
    </Box>
  );
}
