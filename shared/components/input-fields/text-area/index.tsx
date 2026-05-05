import { ChangeEvent } from "react";
import { Textarea, Text, TextareaProps, MantineSize } from "@mantine/core";
import styles from "./textArea.module.css";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@mantine/hooks";

export interface ITextArea extends TextareaProps {
  code?: string;
  charNum?: number;
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  size?: MantineSize;
  showCharNum?: boolean;
  isDisabled?: boolean;
}

export default function qCustomTextArea({
  onChange,
  code,
  value = "",
  showCharNum = true,
  isDisabled = false,
  placeholder,
  rows = 3,
  ...props
}: ITextArea) {
  const small = useMediaQuery("(max-width: 40em)");

  const currentValue = String(value || "");

  const { defaultValue, name, ...restProps } = props;

  const MAX_LENGTH = 150;

  const getNormalizedLength = (value: string) => value.replace(/\r/g, "").replace(/\n/g, "").length;
  const normalizedLength = getNormalizedLength(currentValue);
  const trimToMaxNormalized = (value: string, max: number) => {
    let count = 0;
    let result = "";

    for (const char of value) {
      if (char !== "\n" && char !== "\r") {
        count++;
      }

      if (count > max) break;

      result += char;
    }

    return result;
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const rawValue = event.target.value;

    const trimmedValue = trimToMaxNormalized(rawValue, MAX_LENGTH);

    if (trimmedValue !== rawValue) {
      event.target.value = trimmedValue;
    }

    onChange?.(event);
  };

  return (
    <div className="relative w-full">
      <Textarea
        v2-id={`text-area-${code}`}
        {...restProps}
        name={name}
        autosize
        minRows={3}
        maxRows={props.maxRows ?? 10}
        placeholder={placeholder}
        value={currentValue}
        onChange={handleChange}
        size={small ? "xs" : "md"}
        className="w-full"
        classNames={{
          label: styles.label,
          input: cn(styles.input, isDisabled ? styles.disabledInput : styles.enableInput),
        }}
        styles={{
          ...props.styles,
          wrapper: {
            position: "relative",
          },
        }}
      />
      {showCharNum && (
        <div
          className="absolute pointer-events-none z-10"
          style={{
            bottom: props.error ? "44px" : "20px",
            right: "12px",
          }}>
          <Text className="font-medium text-[13px] text-[#969696] bg-white/90 px-2 py-0.5 rounded">
            {normalizedLength}/150
          </Text>
        </div>
      )}
    </div>
  );
}
