import { CheckboxField } from "@/modules/payroll/PayrollProcessing/components/others/CheckboxField";
import { Flex, Stack, Text } from "@mantine/core";
import { statusColors } from "@shared/assets/types/Global";
import { TextArea, TextInput } from "@shared/components";
import { FieldType } from "@shared/components/input-fields/text-input";
import { ReactNode } from "react";

export enum InputFieldType {
  TextInput = "TextInputField",
  TextArea = "TextAreaField",
  FieldGroup = "TextInputGroup",
  StatusField = "TextStatusField",
  CheckboxField = "CheckboxField",
}

export interface TextFieldProps {
  label?: string;
  leftLabel?: string;
  rightLabel?: string;
  value?: string | number | string[];
  leftValue?: string;
  rightValue?: string;
  type: InputFieldType;
  placeholder?: string;
  isDisabled?: boolean;
  readOnly?: boolean;
  rightSection?: ReactNode;
  checked?: boolean;
  variant?: FieldType;
  onClick?: () => void;
  onChange?: () => void;
  onToggle?: (checked: boolean) => void;
  onClickLookUp?: () => void;
  rows?: number;
}

export function TextField({
  label,
  leftLabel,
  rightLabel,
  value = "",
  leftValue = "",
  rightValue = "",
  type,
  placeholder = "",
  isDisabled = true,
  readOnly = true,
  rightSection,
  checked,
  variant = FieldType.TextInput,
  onClick,
  onChange,
  onToggle,
  onClickLookUp,
  ...props
}: TextFieldProps) {
  const commonProps = {
    size: "lg" as const,
    radius: "md" as const,
    className: "w-full",
    placeholder,
    isDisabled,
    readOnly,
    onClick,
    onChange,
    ...props,
  };

  const textStyle = "text-[#6D6D6D] font-medium text-base leading-4";
  const statusInfo = statusColors.find((item) => item.status === value) || {
    status: "Unknown",
    color: "gray",
  };
  const isTextInput = type === InputFieldType.TextInput;
  const isTextArea = type === InputFieldType.TextArea;
  const isFieldGroup = type === InputFieldType.FieldGroup;
  const isStatusField = type === InputFieldType.StatusField;
  const isCheckboxField = type === InputFieldType.CheckboxField;

  return (
    <>
      {isTextInput && (
        <TextInput
          label={label}
          value={value}
          {...commonProps}
          type={isDisabled ? FieldType.TextInput : variant}
          {...(!isDisabled && variant === FieldType.LookUp && { onClickLookUp })}
        />
      )}

      {isTextArea && <TextArea label={label} value={value} showCharNum={false} maxRows={20} {...commonProps} />}

      {isFieldGroup && (
        <Stack gap={8}>
          <Text className={textStyle}>{label}</Text>
          <Flex gap={12}>
            <TextInput label={leftLabel} value={leftValue} {...commonProps} />
            <TextInput label={rightLabel} value={rightValue} {...commonProps} />
          </Flex>
        </Stack>
      )}

      {isStatusField && (
        <Stack gap={8}>
          <Text className={textStyle}>{label}</Text>
          <Text
            size="md"
            bg={statusInfo.color}
            className="text-base font-normal text-white text-start pl-4 gap-1 rounded-lg py-3 border border-[var(--gray)]"
            children={value}
          />
        </Stack>
      )}

      {isCheckboxField && <CheckboxField label={label} checked={checked} onToggle={onToggle} disabled={isDisabled} />}
    </>
  );
}
