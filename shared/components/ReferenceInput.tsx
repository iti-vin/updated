import { ChangeEvent, useEffect, useState } from "react";
import { TextInput, TextInputProps } from "@mantine/core";

export function formatValue(value: string) {
  return (
    value
      .replace(/\D/g, "")
      .slice(0, 12)
      .match(/.{1,4}/g)
      ?.join("-") ?? ""
  );
}

export interface INumberInput extends TextInputProps {
  code?: string;
  value?: string;
}

export default function ReferenceNoInput({ code, value, ...props }: INumberInput) {
  const [formattedValue, setFormattedValue] = useState("");
  useEffect(() => {
    if (value !== undefined) {
      setFormattedValue(formatValue(value));
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const formatted = formatValue(raw);
    setFormattedValue(formatted);

    props.onChange?.({
      ...e,
      target: {
        ...e.target,
        value: formatted.replace(/-/g, ""),
      },
    } as ChangeEvent<HTMLInputElement>);
  };

  return <TextInput id={`number-input-${code}`} {...props} value={formattedValue} onChange={handleChange} placeholder="0000-0000-0000" maxLength={14} />;
}
