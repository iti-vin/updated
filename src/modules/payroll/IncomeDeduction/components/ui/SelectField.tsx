import { Select } from "@shared/components";

interface DataItems {
  value: string;
  label: string;
}
interface SelectFieldProps {
  placeholder: string;
  data: DataItems[];
}

export function SelectField({ placeholder, data }: SelectFieldProps) {
  return (
    <Select
      placeholder={placeholder}
      data={data}
      styles={{
        input: {
          border: "none",
          fontSize: "14px",
          fontWeight: 500,
          color: "#6D6D6D",
          "&::placeholder": {
            fontSize: "14px",
            fontWeight: 500,
          },
        },
      }}
    />
  );
}
