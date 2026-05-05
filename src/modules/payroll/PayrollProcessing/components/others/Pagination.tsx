/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { em, Flex, Group, Pagination, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { ChangeEvent, useState } from "react";
import { usePayrollProcessingAllFilingQuery } from "../../api/query";
import { PayrollProcessingItems } from "../../models/response/PayrollProcessing";

export interface PaginationI {
  total: number;
  pageSize: number;
  recordsLength: number;
  time: string;
  currentPage: number;
  onPageSizeChange?: (size: number) => void;
  sortFilter: Record<string, PayrollProcessingItems>;
  storedFilters: Record<string, PayrollProcessingItems>;
}

export default function PayrollProcessingPagination({
  total,
  pageSize,
  recordsLength,
  time,
  currentPage,
  onPageSizeChange,
  storedFilters,
  sortFilter,
}: PaginationI) {
  const { data } = usePayrollProcessingAllFilingQuery({ storedFilters, sortFilter });
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);
  const [, setSelectedPageSize] = useState(pageSize);
  const [selectedOption, setSelectedOption] = useState(pageSize === data?.total ? "All" : String(pageSize));

  const handlePageSizeChange = (pageSize: ChangeEvent<HTMLSelectElement>) => {
    const value = pageSize.target.value;
    const newSize = value === "All" ? data?.total! : Number(value);

    setSelectedPageSize(newSize);
    setSelectedOption(value);
    onPageSizeChange?.(newSize);
  };
  return (
    <Group justify={isMobile ? "center" : "space-between"} align="center">
      <Flex>
        <Text size="sm" className="text-gray-500">
          Showing{" "}
          <select
            className="w-[60px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
            value={selectedOption}
            onChange={handlePageSizeChange}>
            <option value="15">15</option>
            <option value="20">20</option>
            <option value="All">All</option>
          </select>{" "}
          data out of {recordsLength} entries found in {time} seconds
        </Text>
      </Flex>
      <Pagination onChange={() => {}} total={total} size="sm" value={currentPage} />
    </Group>
  );
}
