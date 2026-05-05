import { Stack, Text } from "@mantine/core";

interface IDataField {
  label: string;
  value: string | number;
  variant?: "right" | "left" | "leftNoMargin";
}

export default function DataField({ label, value, variant = "right" }: IDataField) {
  const variantClasses = {
    right: "border-r border-black mr-4",
    left: "border-l border-black ml-4",
    leftNoMargin: "border-l border-black",
  };

  return (
    <Stack className={`gap-3 px-3 justify-center items-center ${variantClasses[variant]}`}>
      <Text className="text-sm text-[#6D6D6D] capitalize whitespace-nowrap">{label}</Text>
      <Text className="font-medium text-sm text-[#6D6D6D] whitespace-nowrap">{value}</Text>
    </Stack>
  );
}
