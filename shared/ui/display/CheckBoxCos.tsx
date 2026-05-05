import { Box, Checkbox, CheckboxProps, MantineSize, Stack, Text } from "@mantine/core";
import { useRef, useState, useEffect } from "react";

interface ICustomCheckbox extends CheckboxProps {
  size?: MantineSize;
  isDisabled?: boolean;
  labelSize?: string;
  fieldLabel?: string;
}

export default function CustomCheckbox({
  fieldLabel = "Enter Label",
  label,
  size = "xs",
  isDisabled = false,
  checked = false,
  onChange,
  labelSize,
  ...props
}: ICustomCheckbox) {
  const checkboxRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const input = checkboxRef.current;
    if (!input) return;

    const onFocus = () => setIsFocused(true);
    const onBlur = () => setIsFocused(false);

    input.addEventListener("focus", onFocus);
    input.addEventListener("blur", onBlur);

    return () => {
      input.removeEventListener("focus", onFocus);
      input.removeEventListener("blur", onBlur);
    };
  }, []);

  const inputClass = `border rounded-lg px-4 py-[12px] font-medium text-base flex items-center cursor-pointer transition-colors ${
    isDisabled ? "bg-[#eeeeee] border-[#ced4da]" : isFocused ? "bg-white border-blue-500" : "bg-white border-[#ced4da]"
  }`;

  const labelClass = isDisabled ? "text-[#969696] leading-none" : "text-[#6d6d6d] font-medium text-base leading-none";

  const handleContainerClick = () => {
    if (isDisabled) return;
    checkboxRef.current?.click();
    setTimeout(() => checkboxRef.current?.focus(), 10);
  };

  return (
    <Stack gap={0} className="w-full">
      <Text className="text-[#6d6d6d] font-medium text-[15px] leading-5 mb-2" style={{ fontSize: labelSize }}>
        {fieldLabel}
      </Text>

      <Box className={inputClass} onClick={handleContainerClick}>
        <div onClick={(e) => e.stopPropagation()}>
          <Checkbox
            ref={checkboxRef}
            size={size}
            checked={checked}
            radius="xs"
            label={label}
            {...props}
            onChange={onChange}
            classNames={{
              root: "flex items-center gap-2",
              input: "m-0",
              label: labelClass,
            }}
            styles={{
              label: { fontSize: labelSize },
            }}
          />
        </div>
      </Box>
    </Stack>
  );
}
