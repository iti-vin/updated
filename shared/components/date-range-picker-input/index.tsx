import { Flex, MantineSize, Popover, TextInput, TextInputProps } from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { IconCalendarMonth, IconMinus } from "@tabler/icons-react";
import { ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import styles from "./DateRangePicker.module.css";

interface DateRangeProps extends TextInputProps {
  fp?: string;
  sp?: string;
  fl?: string;
  sl?: string;
  dateValue: [string | null, string | null];
  setDateValue(value: [string | null, string | null]): void;
  direction?: "row" | "column";
  required?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  radius?: "xs" | "sm" | "md" | "lg" | "xl";
  code?: string;
  gap?: number;
  labelClassName?: string;
  className?: string;
  dateErrors?: {
    DateFrom?: ReactNode;
    DateTo?: ReactNode;
  };
  dateDefaultValues?: {
    DateFrom?: string;
    DateTo?: string;
  };
  addAsterisk?: boolean;
  minDate?: string | Date | undefined;
  maxDate?: string | Date | undefined;
  numberOfMonths?: number | undefined;
  isDisabled?: boolean;
}

const labelSizes: Record<string, string> = {
  xs: "text-[0.78rem]",
  sm: "text-[0.84rem]",
  md: "text-[0.94rem]",
  lg: "text-[1rem]",
  xl: "text-[1.05rem]",
};

const iconSize: Record<string, number> = {
  xs: 20,
  sm: 22,
  md: 24,
  lg: 27,
  xl: 30,
};

const calendarSize: Record<string, MantineSize> = {
  xs: "xs",
  sm: "xs",
  md: "xs",
  lg: "sm",
  xl: "md",
};

export default function DateRangePickerInput({
  fp,
  sp,
  fl,
  sl,
  dateValue,
  setDateValue,
  direction = "row",
  required = false,
  radius = "md",
  size = "md",
  code,
  gap = 4,
  className,
  labelClassName,
  dateErrors,
  dateDefaultValues,
  addAsterisk = false,
  minDate,
  maxDate,
  numberOfMonths = 2,
  isDisabled = false,
  ...rest
}: DateRangeProps) {
  const [focused, setFocused] = useState<[boolean, boolean]>([false, false]);
  const [inputs, setInputs] = useState<[string, string]>(["", ""]);
  const [firstOpen, setFirstOpen] = useState(false);
  const [secondOpen, setSecondOpen] = useState(false);
  const inputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];
  const dateDash = "MM/DD/YYYY";
  const dateFrom = 0;
  const dateTo = 1;
  const monthInput = 2;
  const dayInput = 5;
  const dateLength = 10;
  type DateIndex = typeof dateFrom | typeof dateTo;

  const updateTuple = <T,>(tuple: [T, T], index: DateIndex, value: T): [T, T] => {
    const next = [...tuple] as [T, T];
    next[index] = value;
    return next;
  };

  useEffect(() => {
    setInputs([
      dateValue[dateFrom] ? DateTimeUtils.getIsoDateWithBackSlash(dateValue[dateFrom]) : "",
      dateValue[dateTo] ? DateTimeUtils.getIsoDateWithBackSlash(dateValue[dateTo]) : "",
    ]);
  }, [dateValue]);

  const handleInputChange = (value: string, index: DateIndex) => {
    let sanitized = value.replace(/[^0-9/]/g, "");

    if (sanitized.length > dateLength) sanitized = sanitized.slice(dateFrom, dateLength);

    if (sanitized.length === monthInput || sanitized.length === dayInput) {
      if (value.length > inputs[index].length && !sanitized.endsWith("/")) {
        sanitized += "/";
      }
    }

    setInputs((prev) => updateTuple(prev, index, sanitized));
  };

  const handleBlur = (index: DateIndex) => {
    const val = inputs[index];
    const [m, d, y] = val.split("/").map(Number);

    if (!m || !d || !y) {
      resetInput(index);
      return;
    }

    const now = new Date();
    const currentYear = now.getFullYear();

    if (m < 1 || m > 12 || y < currentYear || y > currentYear + 3) {
      resetInput(index);
      return;
    }

    const maxDay = new Date(y, m, 0).getDate();
    if (d < 1 || d > maxDay) {
      resetInput(index);
      return;
    }
    const minLenghtValue = 2;
    const singleDigit = "0";
    const parsed = DateTimeUtils.parseToISO(
      `${y}-${String(m).padStart(minLenghtValue, singleDigit)}-${String(d).padStart(minLenghtValue, singleDigit)}`
    );
    if (!parsed) {
      resetInput(index);
      return;
    }

    const next: [string | null, string | null] = [...dateValue];
    next[index] = parsed;
    setDateValue(next);
  };

  const resetInput = (index: DateIndex) => {
    setInputs((prev) =>
      updateTuple(prev, index, dateValue[index] ? DateTimeUtils.getIsoDateWithBackSlash(dateValue[index]!) : "")
    );
  };

  const onCalChange = ([start, end]: [string | null, string | null]) => {
    const iso: [string | null, string | null] = [
      start ? DateTimeUtils.isoToDateDash(start) : null,
      end ? DateTimeUtils.isoToDateDash(end) : null,
    ];
    setDateValue(iso);
    setInputs([
      iso[dateFrom] ? DateTimeUtils.getIsoDateWithBackSlash(iso[dateFrom]) : "",
      iso[dateTo] ? DateTimeUtils.getIsoDateWithBackSlash(iso[dateTo]) : "",
    ]);

    if (iso[dateFrom] && iso[dateTo]) {
      setFirstOpen(false);
      setSecondOpen(false);
    }
  };

  const common = (index: DateIndex) => ({
    ref: inputRefs[index],
    value: inputs[index],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e.target.value, index),
    onBlur: () => {
      handleBlur(index);
      setFocused((prev) => updateTuple(prev, index, false));
    },
    onFocus: () => setFocused((prev) => updateTuple(prev, index, true)),

    required,
    placeholder: focused[index] ? dateDash : index === dateFrom ? fp || "Select start date" : sp || "Select end date",
    label:
      !fl && !sl ? (
        ""
      ) : (
        <div
          className={cn("flex items-center", labelSizes[size], labelClassName, "font-medium text-[var(--dark-gray)]")}>
          <span className=" text-base">{index === dateFrom ? fl : sl}</span>
          {addAsterisk && (index === dateFrom ? fl : sl) && <span className="text-[var(--red)] ml-1">*</span>}
        </div>
      ),
    radius,
    size,
    error: index === dateFrom ? (dateErrors?.DateFrom ?? undefined) : (dateErrors?.DateTo ?? undefined),
    classNames: {
      input: styles.input,
    },
    rightSection: (
      <IconCalendarMonth
        color="#6d6d6d"
        size={iconSize[size]}
        onClick={
          !isDisabled ? () => (index === dateFrom ? setFirstOpen((o) => !o) : setSecondOpen((o) => !o)) : undefined
        }
        className={`hover:scale-105 ${!isDisabled ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
      />
    ),
  });

  const pickerValue: [Date | null, Date | null] = [
    dateValue[dateFrom] ? DateTimeUtils.isoToDate(dateValue[dateFrom]) : null,
    dateValue[dateTo] ? DateTimeUtils.isoToDate(dateValue[dateTo]) : null,
  ];

  return (
    <Flex direction={direction} className={cn(className, `w-full justify-between items-start pt-1 gap-${gap}`)}>
      <Popover opened={firstOpen} onChange={setFirstOpen} position="bottom" shadow="md" trapFocus returnFocus>
        <Popover.Target>
          <TextInput
            key={`from-${code}`}
            {...common(dateFrom)}
            {...rest}
            disabled={isDisabled}
            className="w-full"
            classNames={{
              input: cn(
                "text-[var(--dark-gray)] placeholder:text-[#9d9d9d]",
                isDisabled ? "bg-[var(--disabledBg)] text-[var(--disabledText)]" : ""
              ),
            }}
          />
        </Popover.Target>
        <Popover.Dropdown className="w-full">
          <DatePicker
            numberOfColumns={numberOfMonths}
            type="range"
            allowSingleDateInRange
            defaultDate={dateValue[dateFrom] ? DateTimeUtils.isoToDate(dateValue[dateFrom]) : undefined}
            value={pickerValue}
            onChange={isDisabled ? () => {} : onCalChange}
            size={calendarSize[size]}
            minDate={minDate}
            maxDate={maxDate}
          />
        </Popover.Dropdown>
      </Popover>

      {direction === "row" && <IconMinus className="mt-8 text-[var(--dark-gray)]" />}

      <Popover opened={secondOpen} onChange={setSecondOpen} position="bottom" shadow="md">
        <Popover.Target>
          <TextInput
            key={`to-${code}`}
            {...common(dateTo)}
            {...rest}
            className="w-full"
            disabled={isDisabled}
            classNames={{
              input: cn(
                "text-[var(--dark-gray)] placeholder:text-[#9d9d9d]",
                isDisabled ? "bg-[var(--disabledBg)] text-[var(--disabledText)]" : ""
              ),
            }}
          />
        </Popover.Target>
        <Popover.Dropdown className="w-full">
          <DatePicker
            numberOfColumns={numberOfMonths}
            type="range"
            allowSingleDateInRange
            defaultDate={dateValue[dateTo] ? DateTimeUtils.isoToDate(dateValue[dateTo]) : undefined}
            value={pickerValue}
            onChange={isDisabled ? () => {} : onCalChange}
            size={calendarSize[size]}
            className="z-[9999]"
            minDate={minDate}
            maxDate={maxDate}
          />
        </Popover.Dropdown>
      </Popover>
    </Flex>
  );
}
