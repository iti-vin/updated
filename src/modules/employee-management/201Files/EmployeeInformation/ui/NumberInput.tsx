import { Flex, NumberInput, NumberInputProps, Stack, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useState } from "react";

interface Props extends NumberInputProps {
  label: string;
  unit: string;
  placeholder?: string;
}

export function NumberField({ label, unit, placeholder, ...props }: Props) {
  const [focused, setFocused] = useState(false);
  const small = useMediaQuery("(max-width: 40em)");

  return (
    <Stack gap={2} className="w-full">
      <Text className="text-[var(--dark-gray)] text-[15px]">{label}</Text>

      <Flex
        className="items-center rounded-lg overflow-hidden"
        style={{
          border: focused ? "1px solid var(--mantine-color-blue-5)" : "1px solid #cfd5da",
        }}>
        <NumberInput
          {...props}
          value={props.value === 0 || isNaN(Number(props.value)) ? undefined : props.value}
          className="w-full"
          size={small ? "xs" : "md"}
          placeholder={placeholder ?? "0"}
          allowNegative={false}
          allowDecimal={false}
          decimalScale={0}
          hideControls
          clampBehavior="strict"
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          styles={{
            input: {
              fontSize: "14px",
              color: "var(--dark-gray)",
              border: "none",
            },
          }}
        />

        <Text className="bg-[var(--light-gray)] text-[var(--grayish)] font-medium text-sm py-[8px] px-3 border-l border-[var(--gray-border)]">
          {unit}
        </Text>
      </Flex>
    </Stack>
  );
}
