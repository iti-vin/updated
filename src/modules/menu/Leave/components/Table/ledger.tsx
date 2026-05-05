import "mantine-datatable/styles.layer.css";
import { DataTable } from "@shared/components";
import { useLeaveLedger } from "../../hooks/useFilings";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { Entries } from "../../models/response";
import { useEffect, useState } from "react";
import { em, Flex, Group, Pagination, Text } from "@mantine/core";
import Container from "@/layout/main/container";
import { useMediaQuery } from "@mantine/hooks";
import { convertNegativeToZero } from "@shared/utils/sharedUtils";

interface LeaveLedgerTableProps {
  id: number;
}

export default function LeaveType({ id }: LeaveLedgerTableProps) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);
  const { data, isFetching, executionTime } = useLeaveLedger(id, page, pageSize);

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setPageSize(pageSize);
    setPage(value);
  };

  useEffect(() => {
    setPage(1);
  }, [id]);

  return (
    <Container>
      <DataTable<Entries>
        isLoading={isFetching}
        idAccessor="id"
        key={`${id}-${page}-${pageSize}`}
        records={data?.employee?.entries ?? []}
        columns={[
          {
            accessor: "dateTransaction",
            title: "Date",
            width: "150px",
            render: (row) => DateTimeUtils.getIsoDateWord(row.dateTransaction),
          },
          { accessor: "documentNo", width: "150px", title: "Document No.", textAlign: "left" },
          { accessor: "source", title: "Particular", width: "full", textAlign: "left" },
          { accessor: "debit", title: "Received", width: "100px", textAlign: "center" },
          {
            accessor: "credit",
            title: "Charged",
            width: "100px",
            textAlign: "center",
            render: (row) => Math.abs(row.credit ?? 0),
          },
        ]}
      />

      <Group justify={isMobile ? "center" : "space-between"} align="center">
        <Flex>
          <Text size="sm" className="text-[#6d6d6d] flex flex-row items-center">
            Showing{" "}
            <div className="px-1 items-center">
              <select
                className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
                value={Math.min(data?.employee?.entries.length ?? 0)}
                onChange={(e) => handlePageSizeChange(Number(e.target.value))}>
                <option value="0" hidden children={Math.min(data?.employee?.entries.length ?? 0)} />
                <option value="15">15</option>
                <option value="30">30</option>
                <option value="45">45</option>
              </select>
            </div>{" "}
            entries
            <p className="pl-1 text-[#969696]">
              | Showing{" "}
              {convertNegativeToZero((data?.employee?.entries ?? 0 >= 1) ? (data?.page! - 1) * data?.pageSize! + 1 : 0)}{" "}
              to {Math.min((data?.page ?? 1) * (data?.pageSize ?? 0), data?.total ?? 0)} of {data?.total ?? 0} entries
              found in {executionTime} seconds
            </p>
          </Text>
        </Flex>
        <Pagination onChange={handlePageChange} total={data?.pageCount ?? 0} size="sm" value={page} />
      </Group>
    </Container>
  );
}
