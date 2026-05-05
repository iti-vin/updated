import { useForm } from "@mantine/form";

export interface ERRequirementFormProps {
  Requirements: ERRequirementItems[];
  FileAttachment: string;
}

export interface ERRequirementItems {
  uploadedFile: File | null;
  type: string;
}

const erRequirementItemValues: ERRequirementItems = {
  uploadedFile: null,
  type: "",
};

export const erRequirementFormValues: ERRequirementFormProps = {
  Requirements: [erRequirementItemValues],
  FileAttachment: "",
};

export const useEditERRequirementsForm = () =>
  useForm<ERRequirementFormProps>({
    mode: "uncontrolled",
    initialValues: erRequirementFormValues,
  });
