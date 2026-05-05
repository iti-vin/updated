import { useEditMissedLogForm, useFilingOnBehalfForm, useNewMissedLogForm } from "@shared/hooks/useForm/ML";

type NewRequestForm = ReturnType<typeof useNewMissedLogForm>;
type EditRequestForm = ReturnType<typeof useEditMissedLogForm>;
type OnBehalfRequestForm = ReturnType<typeof useFilingOnBehalfForm>;

export interface NewRequestProps {
  form: NewRequestForm;
}

export interface EditRequestProps {
  form: EditRequestForm;
}

export interface OnBehalfRequestProps {
  form: OnBehalfRequestForm;
}
