import { Stack } from "@mantine/core";
import { FileFieldName, steps } from "@/modules/timekeeping/EmployeeTimeRecord/constant";
import { FileField, ProgressChart } from "@/modules/timekeeping/EmployeeTimeRecord/components";

export default function DownloadFile() {
  return (
    <Stack className="h-full">
      <ProgressChart currentStep={1} steps={steps} />
      <FileField label="Form" value="template.xlsx" mode={FileFieldName.DOWNLOAD} onDownload={() => {}} />
    </Stack>
  );
}
