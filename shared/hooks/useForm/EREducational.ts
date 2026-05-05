import { useForm } from "@mantine/form";

export type EREducationalFormProps = EREducationalItem[];

export interface EREducationalItem {
  school: string;
  course: string;
  yearFrom: string;
  yearTo: string;
  address: string;
  attainment: FormProps;
  attainmentStatus: FormProps;
}

interface FormProps {
  id: number;
  name: string;
}

const formPropValues: FormProps = {
  id: 0,
  name: "",
};

export const erEducationalItemValues: EREducationalItem = {
  school: "",
  course: "",
  yearFrom: "",
  yearTo: "",
  address: "",
  attainment: formPropValues,
  attainmentStatus: formPropValues,
};

export const erEducationalFormValues: EREducationalFormProps = [erEducationalItemValues];

export const useEditEREducationForm = () =>
  useForm<EREducationalFormProps>({
    mode: "uncontrolled",
    initialValues: erEducationalFormValues,
  });
