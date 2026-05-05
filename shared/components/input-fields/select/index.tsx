import { IconCaretDownFilled, IconCaretUpFilled } from "@tabler/icons-react";
import { Select, SelectProps } from "@mantine/core";
import { useState } from "react";

export interface Props extends SelectProps {
  code?: string;
}
export function CustomSelect({ code, ...props }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Select
      v2-id={`select-field-${code}`}
      rightSection={isOpen ? <IconCaretUpFilled size={16} /> : <IconCaretDownFilled size={16} />}
      onDropdownOpen={() => setIsOpen(true)}
      onDropdownClose={() => setIsOpen(false)}
      {...props}
    />
  );
}
