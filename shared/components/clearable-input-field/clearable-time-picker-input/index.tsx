import { Stack } from "@mantine/core";
import { ClearbleInputProps } from "../types";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import TimePickerInput from "@shared/components/time-picker-input";

export interface Props extends ClearbleInputProps {
  form: any;
  fieldName: string;
  setValue: (value: string | null | undefined) => void;
  value: string | undefined;
}

export function ClearableTimePicker({ ...props }: Props) {
  return (
    <Stack gap={4}>
      <DrawerFieldLabelWithClear label={props.label} value={props.value} onClick={props.onClickRemove} />
      <TimePickerInput key={props.form.key(props.fieldName)} value={props.value} setValue={props.setValue} />
    </Stack>
  );
}
