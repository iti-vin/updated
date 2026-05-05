import { useEditRequestForm, useNewRequestFormCOS, useOnBehalfFormCOS } from "@shared/hooks/useForm/COS";

export type NewFormProps = ReturnType<typeof useNewRequestFormCOS>;
export type EditFormProps = ReturnType<typeof useEditRequestForm>;
export type OnBehalfFormProps = ReturnType<typeof useOnBehalfFormCOS>;

export interface NewRequestProps {
  form: NewFormProps;
}

export interface EditRequestProps {
  form: EditFormProps;
}

export interface OnBehalfRequestProps {
  form: OnBehalfFormProps;
}
