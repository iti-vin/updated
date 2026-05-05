import { Checkbox, RadioProps, Stack, Text } from "@mantine/core";
import { cn } from "@/lib/utils";
import { useChangeOfScheduleStore } from "../store";
import { ModalNames } from "@shared/assets/enums/Modal";

interface CheckboxFieldProps extends RadioProps {
  label?: string;
  placeholder?: string;
  checked?: boolean;
  onToggle?: (checked: boolean) => void;
  onClick?: () => void;
}

export function CheckboxField({ label, placeholder, checked, onToggle, size, disabled = false }: CheckboxFieldProps) {
  const { openConfirmation } = useChangeOfScheduleStore();
  const baseCheckBox = "w-full flex flex-row px-4 py-3 rounded-lg items-center";
  const disabledCheckbox = "border border-[var(--gray-border)] bg-[#eeeeee]";
  const activeCheckbox = "border border-[#559cda]";
  const inactiveCheckBox = "border border-[#ced4da]";

  const handleClick = (nextChecked: boolean) => {
    if (!disabled) {
      onToggle?.(nextChecked);
    }
  };

  return (
    <Stack gap={0} className="w-full pt-1">
      <Text children={label} className="text-[var(--dark-gray)] font-medium text-base leading-4 mb-2" />

      <Stack
        onClick={() => handleClick(!checked)}
        px={12}
        py={10}
        className={cn(
          baseCheckBox,
          checked ? (disabled ? disabledCheckbox : inactiveCheckBox) : disabled ? disabledCheckbox : inactiveCheckBox,
          openConfirmation === ModalNames.RestDayOnBehalf ||
            openConfirmation === ModalNames.RestDayNew ||
            openConfirmation === ModalNames.RestDayEdit
            ? activeCheckbox
            : inactiveCheckBox
        )}>
        <div style={{ pointerEvents: "none" }}>
          <Checkbox
            disabled={disabled}
            checked={checked}
            label={placeholder}
            size={size}
            onChange={() => {}}
            styles={{
              label: { color: "#999999", fontWeight: "500", fontSize: "16px" },
            }}
          />
        </div>
      </Stack>
    </Stack>
  );
}
