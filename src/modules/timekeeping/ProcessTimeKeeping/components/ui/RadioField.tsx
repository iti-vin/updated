import { Radio, RadioProps, Stack } from "@mantine/core";
import { cn } from "@/lib/utils";

interface RadioFieldProps extends RadioProps {
  label: string;
  checked: boolean;
  onToggle: (checked: boolean) => void;
  status?: string;
  datePosted?: string;
}

export function RadioField({ label, checked, onToggle, status, datePosted, size }: RadioFieldProps) {
  const disabled = status === "Cancelled" || datePosted != null;
  const baseCheckBox = "w-full flex flex-row px-4 py-2 rounded-lg items-center";
  const disabledCheckbox = " border border-[#6d6d6d] bg-[#eeeeee]";
  const activeCheckbox = "border-2 border-[#559cda]";
  const inactiveCheckBox = "border border-[#a8a8a8]";
  const handleClick = () => {
    if (!disabled) {
      onToggle(!checked);
    }
  };

  return (
    <Stack
      onClick={handleClick}
      className={cn(
        baseCheckBox,
        checked ? (disabled ? disabledCheckbox : activeCheckbox) : disabled ? disabledCheckbox : inactiveCheckBox
      )}>
      <Radio
        disabled={disabled}
        checked={checked}
        onChange={(e) => onToggle(e.currentTarget.checked)}
        label={label}
        size={size}
        styles={{ label: { color: "#6D6D6D", fontFamily: "Poppins", fontSize: "15px" } }}
      />
    </Stack>
  );
}
