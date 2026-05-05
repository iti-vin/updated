import { Text, Tooltip } from "@mantine/core";
import { forwardRef, ReactNode } from "react";

type TableTextProps = {
  children: ReactNode;
  variant?: "header" | "cell" | "bold";
  tooltip?: string;
};

export const TableText = forwardRef<HTMLSpanElement, TableTextProps>(({ children, variant = "cell", tooltip }, ref) => {
  const baseClass = "text-[13px] text-[#6D6D6D] whitespace-nowrap";

  const styles: Record<NonNullable<TableTextProps["variant"]>, string> = {
    header: "font-medium",
    cell: "",
    bold: "font-semibold text-[#333]",
  };

  const content = (
    <Text component="span" ref={ref} className={`${baseClass} ${styles[variant]}`}>
      {children}
    </Text>
  );

  return tooltip ? (
    <Tooltip label={tooltip} withArrow>
      {content}
    </Tooltip>
  ) : (
    content
  );
});

TableText.displayName = "TableText";
