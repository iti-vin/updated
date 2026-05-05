import { TextInput, TextInputProps } from "@mantine/core";
import styles from "./TextInput.module.css";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@mantine/hooks";
import { IconDots } from "@tabler/icons-react";

export enum FieldType {
  TextInput = "TextInput",
  LookUp = "LookUp",
}
export interface ITextInput extends TextInputProps {
  code?: string;
  isDisabled?: boolean;
  type?: FieldType;
  onClickLookUp?: () => void;
}
export default function CustomTextInput({
  pattern,
  code,
  isDisabled = false,
  styles: customStyles,
  radius = 8,
  type = FieldType.TextInput,
  onClickLookUp,
  readOnly = false,
  ...props
}: ITextInput) {
  const small = useMediaQuery("(max-width: 40em)");
  const isTextLookUp = type === FieldType.LookUp;
  return (
    <TextInput
      size={small ? "xs" : "md"}
      radius={radius}
      autoComplete="on"
      pattern={pattern}
      readOnly={isTextLookUp || isDisabled}
      v2-id={`text-input-${code}`}
      {...props}
      className="w-full"
      rightSection={
        isTextLookUp && !isDisabled ? <IconDots onClick={onClickLookUp} color="#6d6d6d" /> : props.rightSection
      }
      onClick={!isDisabled && isTextLookUp ? onClickLookUp : undefined}
      classNames={{
        label: styles.label,
        input: cn(
          styles.input,
          isDisabled ? styles.disabledInput : styles.enableInput,
          props.error && styles.errorInput
        ),
      }}
      styles={{
        input: { cursor: isDisabled ? "not-allowed" : "pointer", ...customStyles },
        ...customStyles,
      }}
    />
  );
}
