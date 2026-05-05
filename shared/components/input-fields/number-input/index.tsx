import { NumberInput, NumberInputProps } from "@mantine/core";
import styles from "./NumberInput.module.css";
import { useMediaQuery } from "@mantine/hooks";
import { cn } from "@/lib/utils";

export interface Props extends NumberInputProps {
  code?: string;
  pattern?: string;
  isDisabled?: boolean;
}

export default function CustomNumberInput({ isDisabled = false, code, radius = 8, ...props }: Props) {
  const small = useMediaQuery("(max-width: 40em)");

  const inputClass = `${styles.input} ${isDisabled ? styles.disabledInput : styles.enableInput}`;

  return (
    <NumberInput
      hideControls
      readOnly={isDisabled}
      className="w-full"
      v2-id={`number-input-${code}`}
      {...props}
      classNames={{
        label: styles.label,
        input: cn(inputClass, isDisabled ? styles.disabledInput : styles.enableInput, props.error && styles.errorInput),
      }}
      size={small ? "xs" : "md"}
      radius={radius}
      styles={{
        input: { cursor: isDisabled ? "not-allowed" : "pointer" },
      }}
    />
  );
}
