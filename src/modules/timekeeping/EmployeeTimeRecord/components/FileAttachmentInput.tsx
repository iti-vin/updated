import { useRef } from "react";
import { Stack, Text } from "@mantine/core";
import { IconCloudUpload } from "@tabler/icons-react";
import FileField from "./FileField";
import { FileFieldName, FileValidationStep } from "@/modules/timekeeping/EmployeeTimeRecord/constant";
import { useEmployeeTimeRecordStore } from "@/modules/timekeeping/EmployeeTimeRecord/store";

interface FileAttachmentInputProps {
  label: string;
}

export default function FileAttachmentInput({ label }: FileAttachmentInputProps) {
  const { setValidateStep, selectedFile, setSelectedFile } = useEmployeeTimeRecordStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <>
      {!selectedFile ? (
        <Stack gap={8} className="w-full h-full">
          <Text className="text-[#6D6D6D] font-medium text-[15px]">{label}</Text>

          <Stack
            className="border border-dashed border-[#A8A8A8] rounded-lg shadow-sm items-center justify-center w-full h-[50vh] cursor-pointer"
            onClick={() => fileInputRef.current?.click()}>
            <Stack className="w-full h-full justify-center items-center gap-4">
              <IconCloudUpload stroke={1} className="text-[#559CDA] w-[15%] h-[15%]" />
              <Stack gap={0}>
                <Text className="text-[#6D6D6D] font-semibold text-center">
                  Drag & drop files or <span className="text-[#559CDA]">Browse</span>
                </Text>

                <Text className="text-[#6D6D6D] text-sm text-center">
                  Supported formats: xlsx <br /> Max File Size: 25MB
                </Text>
              </Stack>
            </Stack>
          </Stack>

          <input ref={fileInputRef} type="file" accept=".xlsx" className="hidden" onChange={handleFileSelect} />
        </Stack>
      ) : (
        <FileField
          label="Attachment"
          value={selectedFile.name}
          mode={FileFieldName.VALIDATE_TRASH}
          onValidate={() => setValidateStep(FileValidationStep.VALIDATING)}
          onDelete={() => setSelectedFile(null)}
        />
      )}
    </>
  );
}
