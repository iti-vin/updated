import { DatePicker } from "@mantine/dates";
import { Flex, MantineSize, Popover, TextInput, TextInputProps } from "@mantine/core";
import { IconCalendarMonth } from "@tabler/icons-react";
import { Key, KeyboardEvent, ReactNode, useEffect, useState } from "react";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { cn } from "@/lib/utils";

interface DateProps extends Omit<TextInputProps, "value"> {
  value: string | null;
  setValue(iso: string | null): void;
  label?: string;
  placeholder?: string;
  required?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  radius?: "xs" | "sm" | "md" | "lg" | "xl";
  code?: string;
  error?: ReactNode;
  inputKey?: Key | null | undefined;
  labelClassName?: string;
  placeHolderClassName?: string;
  onDateSelected?: () => void;
  maxDate?: string | Date | null;
  minDate?: string | Date | null;
}

const labelSizes: Record<string, string> = {
  xs: "text-[0.78rem]",
  sm: "text-[0.84rem]",
  md: "text-[0.94rem]",
  lg: "text-[1rem]",
  xl: "text-[1.05rem]",
};

const iconSize: Record<string, number> = { xs: 20, sm: 22, md: 24, lg: 27, xl: 30 };

const calendarSize: Record<string, MantineSize> = { xs: "xs", sm: "xs", md: "xs", lg: "md", xl: "md" };

export default function DatePickerInput({
  value,
  setValue,
  label = "",
  placeholder = "Select date",
  size = "md",
  radius = "md",
  required,
  code,
  error,
  inputKey,
  labelClassName,
  placeHolderClassName,
  disabled,
  maxDate,
  minDate,
  ...rest
}: DateProps) {
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const [input, setInput] = useState(value ? DateTimeUtils.getIsoDateWithBackSlash(value) : "");
  const [placeholderState, setPlaceholderState] = useState(placeholder);

  const dateDash = "MM/DD/YYYY";
  const initialLength = 0;
  const monthLength = 2;
  const dayLength = 5;
  const dateLength = 10;

  useEffect(() => {
    setInput(value ? DateTimeUtils.getIsoDateWithBackSlash(value) : "");
  }, [value]);

  const pickerValue = value ? DateTimeUtils.isoToDate(value) : undefined;

  const handleInputChange = (value: string) => {
    let sanitized = value.replace(/[^0-9/]/g, "");

    if (sanitized.length > dateLength) sanitized = sanitized.slice(initialLength, dateLength);

    if (sanitized.length === monthLength && value.length > input.length) {
      sanitized += "/";
    }

    if (sanitized.length === dayLength && value.length > input.length) {
      sanitized = sanitized.slice(initialLength, dayLength) + "/" + sanitized.slice(dayLength);
    }

    setInput(sanitized);
  };

  const handleBlur = () => {
    setTouched(true);

    if (!input.trim()) {
      setPlaceholderState(placeholder);
      return;
    }

    const iso = DateTimeUtils.parseInputToISO(input);
    if (!iso) return;

    setValue(iso);
    setInput(DateTimeUtils.getIsoDateWithBackSlash(iso));
    setPlaceholderState(placeholder);
  };

  const onCalChange = (value: string | null) => {
    if (!value) {
      setValue(null);
      setInput("");
      setOpen(false);
      return;
    }

    const iso = DateTimeUtils.isoToDateDash(value);
    const display = DateTimeUtils.getIsoDateWithBackSlash(iso);

    setValue(iso);
    setInput(display);
    setOpen(false);
    rest.onDateSelected?.();
  };

  const onKeyChange = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      const iso = DateTimeUtils.parseInputToISO(input);
      if (!iso) return;
      setValue(iso);
      setInput(DateTimeUtils.getIsoDateWithBackSlash(iso));
      rest.onDateSelected?.();
    }
  };

  const isInvalidFormat = input.trim().length === 10 && !DateTimeUtils.parseInputToISO(input);

  const labelBaseClass = "font-medium text-[#6d6d6d] flex flex-row gap-1 items-center";

  return (
    <Flex align="flex-start" className="w-full">
      <Popover
        opened={open}
        onChange={setOpen}
        position="bottom"
        shadow="md"
        trapFocus={false}
        returnFocus={false}
        withinPortal={true}>
        <Popover.Target>
          <TextInput
            {...rest}
            value={input}
            vin-id={`date-picker-input-${code}`}
            onChange={(e) => handleInputChange(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={onKeyChange}
            onFocus={() => setPlaceholderState(dateDash)}
            key={inputKey}
            label={
              !label ? (
                ""
              ) : (
                <div className={cn(labelBaseClass, labelSizes[size], labelClassName)}>
                  <span className=" text-base">{label}</span>
                  {required && <p className="text-[var(--red)]">*</p>}
                </div>
              )
            }
            required={false}
            placeholder={placeholderState}
            withAsterisk={false}
            size={size}
            radius={radius}
            className="w-full"
            error={touched && isInvalidFormat ? "Invalid date format" : error}
            classNames={{
              input: cn("poppins font-regular text-[#6d6d6d] text-base", placeHolderClassName),
              root: "h-full flex flex-col justify-between",
            }}
            rightSection={
              <IconCalendarMonth
                size={iconSize[size]}
                onClick={(e) => {
                  if (!disabled) {
                    setOpen((o) => !o);
                  }
                  e.stopPropagation();
                }}
                color="#6d6d6d"
                className="cursor-pointer hover:scale-105"
              />
            }
            disabled={disabled}
          />
        </Popover.Target>
        <Popover.Dropdown className="w-full">
          <DatePicker
            defaultDate={pickerValue}
            value={pickerValue}
            onChange={onCalChange}
            size={calendarSize[size]}
            allowDeselect={false}
            maxDate={maxDate!}
            minDate={minDate!}
          />
        </Popover.Dropdown>
      </Popover>
    </Flex>
  );
}
