import { IconCaretDownFilled, IconCaretUpFilled } from "@tabler/icons-react";
import { Select, SelectProps } from "@mantine/core";
import { useState } from "react";
import { useMediaQuery } from "@mantine/hooks";
import styles from "./index.module.css";
import { cn } from "@/lib/utils";

interface ISelect extends SelectProps {
  code?: string;
  isDisabled?: boolean;
}

export function CustomSelect({ code, isDisabled = false, ...props }: ISelect) {
  const [isOpen, setIsOpen] = useState(false);
  const small = useMediaQuery("(max-width: 40em)");

  return (
    <Select
      {...props}
      size={small ? "xs" : "md"}
      radius={8}
      disabled={isDisabled}
      v2-id={`select-field-${code}`}
      rightSection={
        isOpen ? <IconCaretUpFilled size={16} color="#6d6d6d" /> : <IconCaretDownFilled size={16} color="#6d6d6d" />
      }
      onDropdownOpen={() => !isDisabled && setIsOpen(true)}
      onDropdownClose={() => !isDisabled && setIsOpen(false)}
      onClick={(e) => {
        if (isDisabled) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
      className={`${props.className} w-full`}
      classNames={{
        label: styles.label,
        input: cn(
          styles.input,
          isDisabled ? styles.disabledInput : styles.enableInput,
          props.error && styles.errorInput
        ),
        options: "text-[var(--dark-gray)]",
        ...props.classNames,
      }}
      styles={{
        input: {
          fontSize: "16px",
          color: "var(--dark-gray)",
          cursor: isDisabled ? "not-allowed" : "pointer",
          border: props.error ? "1px solid var(--mantine-color-error)" : undefined,
        },
        ...props.styles,
      }}
      error={props.error}
      readOnly={isDisabled}
    />
  );
}
