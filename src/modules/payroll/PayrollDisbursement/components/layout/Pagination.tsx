/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { em, Flex, Group, Pagination, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { PaginationI } from "@shared/assets/types/Component";
import { useDisbursementContext } from "../../context";
import { usePayrollDisbursementStore } from "../../store";

export function PaginationTable({ total, pageSize, recordsLength, time, currentPage }: PaginationI) {
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);
  const { onHandleChangePage, onHandlePageSize } = useDisbursementContext();
  const { page } = usePayrollDisbursementStore();

  return (
    <Group justify={isMobile ? "center" : "space-between"} align="center">
      <Flex>
        <Text size="sm" className="text-gray-500">
          Showing{" "}
          <select
            className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
            value={Math.min(currentPage * pageSize, recordsLength)}
            onChange={(e) => onHandlePageSize({ PageSize: e.target.value })}>
            <option value="10">10</option>
            <option value="20">50</option>
            <option value={recordsLength}>All</option>
          </select>{" "}
          data out of {recordsLength} entries found in {time} seconds
        </Text>
      </Flex>
      <Pagination onChange={onHandleChangePage} total={total} size="sm" value={page} />
    </Group>
  );
}
