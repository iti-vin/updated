/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { em, Flex, Group, Pagination, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

interface PaginationProps {
  total: number;
  pageSize: number;
  recordsLength: number;
  time: string;
  currentPage: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export default function CustomPagination({
  total,
  pageSize,
  recordsLength,
  time,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);

  return (
    <Group justify={isMobile ? "center" : "space-between"} align="center">
      <Flex>
        <Text size="sm" className="text-gray-500">
          Showing{" "}
          <select
            className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}>
            <option value="30">30</option>
            <option value="50">50</option>
            <option value={recordsLength}>All</option>
          </select>{" "}
          data out of {recordsLength} entries found in {time} seconds
        </Text>
      </Flex>
      <Pagination onChange={onPageChange} total={total} size="sm" value={undefined} />
    </Group>
  );
}
