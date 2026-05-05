import { Stack } from "@mantine/core";
import {
  FileFieldName,
  steps,
  FileValidationStep,
  ContainerDialogName,
  validateStates,
} from "@/modules/timekeeping/EmployeeTimeRecord/constant";
import { useEmployeeTimeRecordStore } from "@/modules/timekeeping/EmployeeTimeRecord/store";
import { FileField, ProgressChart } from "@/modules/timekeeping/EmployeeTimeRecord/components";
import ContainerDialog from "@/modules/timekeeping/EmployeeTimeRecord/components/ContainerDialog";
import FileAttachmentInput from "@/modules/timekeeping/EmployeeTimeRecord/components/FileAttachmentInput";

export default function ValidateFile() {
  const { validateStep, setValidateStep, selectedFile } = useEmployeeTimeRecordStore();

  return (
    <Stack className="h-full">
      <ProgressChart currentStep={2} steps={steps} />

      {validateStep === FileValidationStep.UPLOAD && <FileAttachmentInput label="Attachment" />}

      {validateStep === FileValidationStep.VALIDATE && (
        <FileField
          label="Attachment"
          value={selectedFile?.name}
          mode={FileFieldName.VALIDATE_TRASH}
          onValidate={() => setValidateStep(FileValidationStep.VALIDATING)}
          onDelete={() => setValidateStep(FileValidationStep.UPLOAD)}
        />
      )}

      {validateStep === FileValidationStep.VALIDATING && (
        <>
          <FileField label="Attachment" value={selectedFile?.name} mode={FileFieldName.VALIDATE_DISABLED} />

          <ContainerDialog currentState={ContainerDialogName.VALIDATE} states={validateStates} />
        </>
      )}

      {validateStep === FileValidationStep.SUCCESS && (
        <>
          <FileField
            label="Attachment"
            value={selectedFile?.name}
            mode={FileFieldName.VALIDATE_TRASH}
            onValidate={() => setValidateStep(FileValidationStep.VALIDATING)}
            onDelete={() => setValidateStep(FileValidationStep.UPLOAD)}
          />
          <ContainerDialog currentState={ContainerDialogName.SUCCESS} states={validateStates} />
        </>
      )}

      {validateStep === FileValidationStep.ERROR && (
        <ContainerDialog currentState={ContainerDialogName.FAILED} states={validateStates} />
      )}
    </Stack>
  );
}
