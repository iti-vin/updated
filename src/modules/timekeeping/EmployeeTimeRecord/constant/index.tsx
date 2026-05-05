import { Text } from "@mantine/core";
import { IconCircleCheck, IconLoader } from "@tabler/icons-react";
import { ReactNode } from "react";

export const FileFieldName = {
  VIEW: "view",
  DOWNLOAD: "download",
  VALIDATE_TRASH: "validate-trash",
  VALIDATE_DISABLED: "validate-disabled",
} as const;

export type FileFieldType = (typeof FileFieldName)[keyof typeof FileFieldName];

export const FileValidationStep = {
  UPLOAD: "UPLOAD",
  VALIDATE: "VALIDATE",
  VALIDATING: "VALIDATING",
  SUCCESS: "SUCCESS",
  ERROR: "ERROR",
} as const;

export type FileValidationStepType = (typeof FileValidationStep)[keyof typeof FileValidationStep];

export const StepName = {
  DOWNLOAD: "Download",
  VALIDATE: "Validate",
  SUBMIT: "Submit",
} as const;

export type StepKeyType = (typeof StepName)[keyof typeof StepName];

interface StepProps {
  key: StepKeyType;
  label: string;
  progress: number;
  step: number;
}
export const steps: StepProps[] = [
  {
    step: 1,
    progress: 25,
    key: StepName.DOWNLOAD,
    label: "Download the excel template file",
  },
  {
    step: 2,
    progress: 50,
    key: StepName.VALIDATE,
    label: "Upload and validate the filled-out Excel template.",
  },
  {
    step: 3,
    progress: 75,
    key: StepName.SUBMIT,
    label: "Submit File",
  },
];

export const ContainerDialogName = {
  VALIDATE: "Validate",
  SUCCESS: "Success",
  FAILED: "Failed",
};

export type ContainerDialogType = (typeof ContainerDialogName)[keyof typeof ContainerDialogName];

export interface ContainerDialogProps {
  key: ContainerDialogType;
  label: string;
  description?: ReactNode;
  icon?: ReactNode;
}

export const validateStates: ContainerDialogProps[] = [
  {
    key: ContainerDialogName.VALIDATE,
    label: "Validating...",
    description: (
      <Text className="text-center text-[#6D6D6D]">
        We're validating the file to ensure all required <br /> fields are complete and properly formatted. <br /> This
        may take a moment.
      </Text>
    ),
    icon: <IconLoader stroke={1} className="h-1/4 w-1/4 text-[#559CDA] animate-spin" />,
  },
  {
    key: ContainerDialogName.SUCCESS,
    label: "Validation Successful",
    description: (
      <Text className="text-center text-[#6D6D6D]">
        All 25 rows in the uploaded file are valid. <br /> You may now proceed to submit.
      </Text>
    ),
    icon: <IconCircleCheck stroke={1} className="h-1/4 w-1/4 text-[#1E8449]" />,
  },
  {
    key: ContainerDialogName.FAILED,
    label: "Error Found",
  },
];
