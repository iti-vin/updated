import styles from "./MultiSelect.module.css";
import { IconCaretDownFilled, IconCaretUpFilled } from "@tabler/icons-react";
import { useState } from "react";
import { MultiSelect, MultiSelectProps } from "@mantine/core";

export interface FieldProps extends MultiSelectProps {
  code?: string;
  error?: string | undefined;
}
export default function CustomMultiSelect({ code, error, rightSection, ...props }: FieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  const hasValue = (props.value ?? []).length > 0;

  const iconClass = isOpen ? (
    <IconCaretUpFilled size={16} color="#6d6d6d" />
  ) : (
    <IconCaretDownFilled size={16} color="#6d6d6d" />
  );
  return (
    <MultiSelect
      {...props}
      v2-id={`multi-select-${code}`}
      placeholder={hasValue ? "" : props.placeholder}
      rightSection={rightSection || iconClass}
      onDropdownOpen={() => setIsOpen(true)}
      onDropdownClose={() => setIsOpen(false)}
      className="w-full"
      classNames={{
        input: `${styles.input} cursor-pointer`,
        label: styles.label,
        pill: styles.pill,
        option: "text-[var(--dark-gray)]",
        inputField: styles.inputField,
      }}
      styles={{
        input: { border: "1px solid var(--gray-border)" },
      }}
      error={error}
    />
  );
}
