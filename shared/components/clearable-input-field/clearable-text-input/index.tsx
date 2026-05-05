import { Stack, TextInputProps } from "@mantine/core";
import { TextInput } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";

export interface Props extends TextInputProps {
  label: string;
  placeholder: string;
  onClickRemove: () => void;
  value: string;
  form: any;
  fieldName: string;
}

export function ClearableTextInput({ onBlur, ...props }: Props) {
  return (
    <Stack gap={4}>
      <DrawerFieldLabelWithClear label={props.label} value={props.value} onClick={props.onClickRemove} />

      <TextInput
        placeholder={props.placeholder}
        key={props.form.key(props.fieldName)}
        {...props.form.getInputProps(props.fieldName)}
        onBlur={onBlur}
      />
    </Stack>
  );
}
