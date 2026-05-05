import { cn } from "@/lib/utils";
import { TimePicker, TimePickerProps } from "@mantine/dates";
import { useClickOutside, useHotkeys } from "@mantine/hooks";
import { IconClock12, IconClock24 } from "@tabler/icons-react";
import { useState } from "react";
import "./index.css";

interface TimePickerInputProps extends TimePickerProps {
  label?: string;
  withSeconds?: boolean;
  withDropdown?: boolean;
  format?: "12h" | "24h";
  required?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  setValue?(date: string | null): void;
  code?: string;
  labelClassName?: string;
  isDisabled?: boolean;
}

const labelSizes: Record<string, string> = {
  xs: "text-[0.78rem]",
  sm: "text-[0.84rem]",
  md: "text-[0.94rem]",
  lg: "text-[1rem]",
  xl: "text-[1.05rem]",
};

const iconSize: Record<string, number> = { xs: 20, sm: 22, md: 24, lg: 27, xl: 30 };

export default function TimePickerInput({
  label,
  withSeconds = false,
  withDropdown = false,
  format = "12h",
  size = "md",
  radius = "md",
  required,
  value,
  setValue,
  code,
  labelClassName,
  isDisabled,
  ...props
}: TimePickerInputProps) {
  const [open, setOpen] = useState<boolean>(false);

  const timePickerRef = useClickOutside(() => setOpen(false), ["click", "touchstart"]);

  useHotkeys([["tab", () => setOpen(false)]]);

  const labelBaseClass = "font-medium text-[#6d6d6d] flex flex-row gap-1 text-base";

  const commonProps = () => ({
    className: "cursor-pointer hover:scale-105",
    onClick: () => !isDisabled && setOpen(!open),
    size: iconSize[size],
    color: "var(--dark-gray)",
  });

  return (
    <div ref={timePickerRef} className={`w-full ${isDisabled && "cursor-not-allowed"}`}>
      <TimePicker
        {...props}
        readOnly={isDisabled}
        v2-id={`time-picker-input-${code}`}
        label={
          !label ? (
            ""
          ) : (
            <div className={cn(labelBaseClass, labelSizes[size], labelClassName)}>
              <span className=" text-base">{label}</span>
              {required && <p className="text-red-500">*</p>}
            </div>
          )
        }
        withSeconds={withSeconds}
        hoursInputProps={{ placeholder: "hh" }}
        minutesInputProps={{ placeholder: "mm" }}
        secondsInputProps={{ placeholder: "ss" }}
        withDropdown={withDropdown}
        format={format}
        size={size}
        radius={radius}
        required={required}
        withAsterisk={false}
        popoverProps={{
          opened: open,
          onClose: () => setOpen(false),
          closeOnEscape: true,
          withinPortal: false,
        }}
        value={value!}
        defaultValue={value!}
        onChange={(date) => {
          setValue?.(date);
          setOpen(false);
        }}
        className="w-full"
        onFocusCapture={() => setOpen(true)}
        classNames={{
          input: "timepicker-input text-[#6d6d6d] hide-meridiem-select text-base",
          field: "text-white",
          root: "w-full",
        }}
        styles={{
          label: { color: "var(--dark-gray)" },
          field: {
            color: "var(--dark-gray)",
            fontWeight: 500,
            minWidth: 40,
          },
          input: {
            pointerEvents: isDisabled ? "none" : "auto",
            border: isDisabled ? "1px solid var(--lightest-gray)" : undefined,
            backgroundColor: isDisabled ? "var(--dirtyWhite)" : undefined,
            minWidth: 40,
          },
        }}
        rightSection={format === "12h" ? <IconClock12 {...commonProps()} /> : <IconClock24 {...commonProps()} />}
      />
    </div>
  );
}
