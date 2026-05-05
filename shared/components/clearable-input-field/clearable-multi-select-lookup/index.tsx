import { MultiSelect, Stack } from "@mantine/core";
import { ClearbleInputProps } from "../types";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { IconDots } from "@tabler/icons-react";

interface Props extends ClearbleInputProps {
  data: { label: string; value: string }[];
  onClickLookUp: () => void;
  clearValue: string | undefined;
  values: string[];
}

export function ClearableMultiSelectLookUp({ ...props }: Props) {
  return (
    <Stack gap={4}>
      <DrawerFieldLabelWithClear label={props.label} value={props.clearValue} onClick={props.onClickRemove} />
      <MultiSelect
        placeholder={props.values.length > 0 ? "" : props.placeholder}
        readOnly
        data={props.data}
        value={props.values}
        onClick={props.onClickLookUp}
        classNames={{
          pill: "bg-[#eeeeee] border-[#a8a8a8] border w-full text-[#6D6D6D] font-semibold",
          input: "rounded-lg py-2",
          wrapper: "rounded-lg",
          inputField: "placeholder:text-[var(--grayish)] text-base",
        }}
        rightSection={<IconDots onClick={props.onClickLookUp} />}
      />
    </Stack>
  );
}
