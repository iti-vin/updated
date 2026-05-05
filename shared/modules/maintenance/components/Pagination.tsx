import { em, Flex, Group, Pagination, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { pageSizeMultiArray } from "@shared/utils/sharedUtils";

interface MaintenancePaginationProps {
  pageNumber: number;
  pageSize: number;

  totalRecords?: number;
  executionTime?: number;
  recordsLength: number;
  onPageSizeChange?: (value: number) => void;
  onPageNumberChange?: (value: number) => void;
}

export default function MaintenancePagination({
  pageSize,
  pageNumber,
  totalRecords,
  executionTime,
  recordsLength,
  onPageSizeChange,
  onPageNumberChange,
}: MaintenancePaginationProps) {
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);
  return (
    <Group justify={isMobile ? "center" : "space-between"} align="center">
      <Flex>
        <Text size="sm" className="text-gray-500">
          Showing{" "}
          <select
            className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
            value={pageSize}
            onChange={(e) => onPageSizeChange!(Number(e.target.value!))}>
            <option value="0" hidden children={pageSize} />
            {pageSizeMultiArray.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>{" "}
          data out of {recordsLength} entries found in {executionTime} seconds
        </Text>
      </Flex>
      <Pagination onChange={onPageNumberChange} total={totalRecords!} size="sm" value={pageNumber} />
    </Group>
  );
}
