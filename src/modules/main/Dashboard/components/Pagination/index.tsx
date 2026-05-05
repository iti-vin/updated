/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { em, Flex, Group, Pagination, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

export interface PaginationProps {
  total: number;
  pageSize: number;
  recordsLength: number;
  time: string;
  currentPage: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export default function PaginationComponent({
  total,
  pageSize,
  recordsLength,
  time,
  currentPage,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSize = parseInt(e.target.value);
    onPageSizeChange(newSize);
  };

  const showingCount = Math.min(currentPage * pageSize, recordsLength);

  const availablePageSizes = [10, 20, 50].filter((size) => size <= recordsLength);
  if (!availablePageSizes.includes(pageSize)) availablePageSizes.push(pageSize);

  return (
    <Group justify={isMobile ? "center" : "space-between"} align="center">
      <Flex>
        <Text size="sm" className="text-gray-500">
          Showing{" "}
          <select
            className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
            value={pageSize}
            onChange={handlePageSizeChange}>
            {availablePageSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
            {recordsLength > Math.max(...availablePageSizes) && <option value={recordsLength}>All</option>}
          </select>{" "}
          data out of {showingCount} entries found in {time} seconds
        </Text>
      </Flex>
      <Pagination onChange={onPageChange} total={total} size="sm" value={currentPage} />
    </Group>
  );
}
