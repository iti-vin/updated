import { em, Flex, Group, Pagination, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { option } from "shared/assets/data/pagination.json";

export interface Props {
  total?: number;
  pageSize: number;
  recordsLength: number;
  time: string;
  currentPage: number;
  startNumber?: number;
  lastNumber?: number;
  pageCount?: number;
  page: number;
  onHandleChangePage: (page?: number) => void;
  onHandlePageSize: (size?: any) => void;
}

export function CustomPagination({
  startNumber = 0,
  lastNumber = 0,
  pageCount,
  pageSize,
  recordsLength = 0,
  time,
  page,
  onHandleChangePage,
  onHandlePageSize,
}: Props) {
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);

  return (
    <Group justify={isMobile ? "center" : "space-between"} align="center">
      <Flex>
        <Text size="sm" className="text-[var(--dark-gray)] flex flex-row items-center">
          Showing{" "}
          <div className="px-1 items-center">
            <select
              className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
              value={pageSize}
              onChange={(e) => onHandlePageSize({ PageSize: e.target.value })}>
              <option value="0" hidden children={pageSize} />
              {option.map((item) => (
                <option value={item.value}>{item.label}</option>
              ))}
            </select>
          </div>{" "}
          entries
          <p className="pl-1 text-[var(--grayish)]">
            | Showing {startNumber} to {lastNumber} of {recordsLength} entries found in {time} seconds
          </p>
        </Text>
      </Flex>
      <Pagination onChange={onHandleChangePage} total={pageCount!} size="sm" value={page} />
    </Group>
  );
}
