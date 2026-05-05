import { Stack } from "@mantine/core";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { ClearbleInputProps } from "../types";
import { FieldType } from "@shared/components/input-fields/text-input";
import { TextInput } from "@shared/components";

interface Props extends ClearbleInputProps {
  form: any;
  fieldName: string;
  onClickLookUp: () => void;
  value: string;
}

export function ClearableTextInputLookUp({ ...props }: Props) {
  return (
    <Stack gap={4}>
      <DrawerFieldLabelWithClear label={props.label} value={props.value} onClick={props.onClickRemove} />
      <TextInput
        type={FieldType.LookUp}
        placeholder={props.placeholder}
        key={props.form.key(props.fieldName)}
        {...props.form.getInputProps(props.fieldName)}
        onClickLookUp={props.onClickLookUp}
        value={props.value}
      />
    </Stack>
  );
}
