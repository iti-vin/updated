import { TextInputProps } from "@mantine/core";
import { TextInput } from "@shared/components";

interface TextFieldProps extends TextInputProps {
  placeholder: string;
}

export function TextField({ placeholder }: TextFieldProps) {
  return (
    <TextInput
      placeholder={placeholder}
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
