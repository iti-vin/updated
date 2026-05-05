import { ComboboxItem, Stack } from "@mantine/core";
import { Select } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { ClearbleInputProps } from "../types";

interface Props extends ClearbleInputProps {
  data: { label: string; value: string }[];
  value: string | null | undefined;
  onChange: ((value: string | null, option: ComboboxItem) => void) | undefined;
}

export function ClearableSelect({ ...props }: Props) {
  return (
    <Stack gap={4}>
      <DrawerFieldLabelWithClear label={props.label} value={props.value!} onClick={props.onClickRemove} />

      <Select placeholder={props.placeholder} data={props.data} value={props.value} onChange={props.onChange} />
    </Stack>
  );
}
