import { useEditRequestOBForm, useFilingOnBehalfOBForm, useNewRequestOBForm } from "@shared/hooks/useForm/OB";

export type NewFormProps = ReturnType<typeof useNewRequestOBForm>;

export interface NewRequestProps {
  form: NewFormProps;
}

export type OnBehalfFormProps = ReturnType<typeof useFilingOnBehalfOBForm>;

export interface OnBehalfRequestProps {
  form: OnBehalfFormProps;
}

export type EditFormProps = ReturnType<typeof useEditRequestOBForm>;

export interface EditRequestProps {
  form: EditFormProps;
}
