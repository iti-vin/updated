import { DataTable, DataTableColumn } from "mantine-datatable";
import { Box, Flex, Text } from "@mantine/core";
import { IconSquarePlus } from "@tabler/icons-react";
import { ReactNode } from "react";

interface ITable<RowData> {
  records: RowData[];
  columns: DataTableColumn<RowData>[];
  noRecordsText?: string;
  variant?: "default" | "form";
  footer?: ReactNode;
  onClick?: () => void;
  label?: string;
}

export function Table<RowData>({
  records,
  columns,
  noRecordsText = "No records found",
  variant = "default",
  footer,
  onClick,
  label,
}: ITable<RowData>) {
  return (
    <Box className={`border border-[#CCCCCC] rounded-xl overflow-hidden ${variant === "form" ? "bg-white" : ""}`}>
      <DataTable
        records={records}
        noRecordsText={noRecordsText}
        minHeight={records.length === 0 ? 150 : "auto"}
        className="border-0"
        classNames={{
          root: "rounded-md",
          header: variant === "default" ? "bg-[#EEEEEE] text-[#6D6D6D]" : "bg-white text-[#6D6D6D]",
          table: variant === "default" ? "bg-[#EEEEEE]" : "bg-white",
        }}
        rowClassName={() => (variant === "default" ? "bg-[#EEEEEE]" : "bg-white")}
        columns={columns}
      />

      {(variant === "form" || footer) && (
        <Box className="p-3 border-t border-[#CCCCCC] cursor-pointer hover:bg-[#f3f8fd] transition-colors duration-200 group">
          {footer ?? (
            <Flex className="items-center group" onClick={onClick}>
              <IconSquarePlus
                stroke={1.5}
                className="text-[#559CDA] group-hover:text-[#317ec5] transition-colors duration-200"
              />
              <Text className="text-[#559CDA] font-medium text-xs uppercase p-2 group-hover:text-[#317ec5] transition-colors duration-200">
                {label}
              </Text>
            </Flex>
          )}
        </Box>
      )}
    </Box>
  );
}
