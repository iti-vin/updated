import { SegmentedControl, SegmentedControlProps } from "@mantine/core";

type Props = SegmentedControlProps;

export function SegmentControlInput({ w = 120, ...props }: Props) {
  return (
    <SegmentedControl
      w={w}
      {...props}
      classNames={{
        label:
          "flex items-center justify-center w-full h-full p-0 focus:border focus:border-[var(--dark-gray)] rounded-lg",
        indicator: "border border-[var(--border-light)] rounded-md",
      }}
    />
  );
}
