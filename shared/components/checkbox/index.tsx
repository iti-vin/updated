import { Box, Checkbox, CheckboxProps, MantineSize, Stack, Text } from "@mantine/core";
import styles from "./index.module.css";

interface ICustomCheckbox extends CheckboxProps {
  size?: MantineSize;
  isDisabled?: boolean;
  labelSize?: string;
}

export function CustomCheckbox({
  label = "Enter Label",
  placeholder = "Enter placeholder",
  size = "xs",
  isDisabled = false,
  checked,
  labelSize,
  ...props
}: ICustomCheckbox) {
  const inputClass = `${styles.inputBox} ${isDisabled ? styles.disabledInput : styles.enabledInput}`;
  const labelClass = isDisabled ? styles.disabledLabel : styles.enableLabel;

  return (
    <Stack gap={0} className="w-full">
      <Text className={styles.label} style={{ fontSize: labelSize }}>
        {label}
      </Text>

      <Box className={inputClass}>
        <Checkbox
          size={size}
          checked={checked}
          label="Mark this as a Rest Day"
          radius="xs"
          {...props}
          classNames={{
            root: "flex items-center gap-2",
            input: "m-0",
            label: `${labelClass}`,
          }}
          styles={{
            label: { fontSize: labelSize },
          }}
        />
      </Box>
    </Stack>
  );
}
