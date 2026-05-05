import { Stack } from "@mantine/core";
import { FileFieldName, steps } from "@/modules/timekeeping/EmployeeTimeRecord/constant";
import { useEmployeeTimeRecordStore } from "@/modules/timekeeping/EmployeeTimeRecord/store";
import { FileField, ProgressChart } from "@/modules/timekeeping/EmployeeTimeRecord/components";

export default function SubmitFile() {
  const { selectedFile } = useEmployeeTimeRecordStore();
  return (
    <Stack className="h-full">
      <ProgressChart currentStep={3} steps={steps} />

      <FileField label="Attachment" value={selectedFile?.name} mode={FileFieldName.VIEW} />
    </Stack>
  );
}
