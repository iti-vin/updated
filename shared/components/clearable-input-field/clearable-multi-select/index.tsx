import { Stack } from "@mantine/core";
import { ClearbleInputProps } from "../types";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { MultiSelect } from "@shared/components";

interface Props extends ClearbleInputProps {
  value: string[] | undefined;
  data: {
    label: string;
    value: string;
  }[];
  onChange: ((value: string[]) => void) | undefined;
}

export function ClearableMultiSelect({ ...props }: Props) {
  return (
    <Stack gap={4}>
      <DrawerFieldLabelWithClear label={props.label} value={props.value} onClick={props.onClickRemove} />

      <MultiSelect placeholder={props.placeholder} data={props.data} value={props.value} onChange={props.onChange} />
    </Stack>
  );
}
