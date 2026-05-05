import { Checkbox, RadioProps, Stack } from "@mantine/core";
import { cn } from "@/lib/utils";

interface CheckboxFieldProps extends RadioProps {
  label?: string;
  checked?: boolean;
  onToggle?: (checked: boolean) => void;
}

export function CheckboxField({ label, checked, onToggle, size, disabled = false }: CheckboxFieldProps) {
  const baseCheckBox = "w-full flex flex-row px-4 py-2 rounded-lg items-center";
  const disabledCheckbox = " border border-[#6d6d6d] bg-[#eeeeee]";
  const activeCheckbox = "border-2 border-[#559cda]";
  const inactiveCheckBox = "border border-[#a8a8a8]";
  const handleClick = () => {
    if (!disabled) {
      onToggle?.(!checked);
    }
  };

  return (
    <Stack
      onClick={handleClick}
      className={cn(
        baseCheckBox,
        checked ? (disabled ? disabledCheckbox : activeCheckbox) : disabled ? disabledCheckbox : inactiveCheckBox
      )}>
      <Checkbox
        disabled={disabled}
        checked={checked}
        onChange={(e) => onToggle?.(e.currentTarget.checked)}
        label={label}
        size={size}
        styles={{ label: { color: "#6D6D6D", fontFamily: "Poppins", fontSize: "15px" } }}
      />
    </Stack>
  );
}
