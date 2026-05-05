/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Mantine Modules
import { em, Flex, Group, Pagination, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useOvertimeContext } from "../../context";
import { useOvertimeStore } from "../../store";
import { PaginationI } from "../../assets/types";

export default function index({
  startNumber = 0,
  lastNumber = 0,
  pageCount,
  pageSize,
  recordsLength = 0,
  time,
}: PaginationI) {
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);
  const { onHandleChangePage, onHandlePageSize } = useOvertimeContext();
  const { page } = useOvertimeStore();

  return (
    <Group justify={isMobile ? "center" : "space-between"} align="center">
      <Flex>
        <Text size="sm" className="text-[#6d6d6d] flex flex-row items-center" span>
          Showing{" "}
          <div className="px-1 items-center">
            <select
              className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
              value={pageSize}
              onChange={(e) => onHandlePageSize({ PageSize: e.target.value })}>
              <option value="0" hidden children={pageSize} />
              <option value="15">15</option>
              <option value="30">30</option>
              <option value="45">45</option>
            </select>
          </div>{" "}
          entries
          <Text className="pl-1 text-[#969696]" span>
            | Showing {startNumber} to {lastNumber} of {recordsLength} entries found in {time} seconds
          </Text>
        </Text>
      </Flex>
      <Pagination onChange={onHandleChangePage} total={pageCount!} size="sm" value={page} />
    </Group>
  );
}
