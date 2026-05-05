import { Box, Flex, Stack, Text } from "@mantine/core";
import { useEffect, useState } from "react";
import { useLoanLedgerStore } from "./store";
import { Filter, Modal, Pagination, Table } from "./components";
import { useQuery } from "@tanstack/react-query";
import { LoanFiling } from "./models/response/loanFiling";
import { LoanLedgerServices } from "./service/api";
import Loading from "@shared/components/loading";
import { headerTable } from "./constant/data/headerTable";

export default function LoanLedger() {
  const { setOpenDialog, time, storedFilters, storedPage, setStoredPage, refresh, setStoredFilters, setDataFilter } = useLoanLedgerStore();
  const [initialFilters, setInitialFilters] = useState<any>(null);

  const { data: cutoffData } = useQuery({
    queryKey: ["cutoff"],
    queryFn: () => LoanLedgerServices.getCutOff(),
    staleTime: 5 * 60 * 1000,
  });

  const { data, refetch } = useQuery<LoanFiling>({
    queryKey: ["loanFiling", storedPage, storedFilters?.apiFilters],
    queryFn: async () => {
      const params = {
        ...storedPage,
        ...storedFilters?.apiFilters,
      };

      const result = await LoanLedgerServices.getLoanFiling(params);

      return result;
    },
    enabled: true,
    staleTime: 0,
  });

  useEffect(() => {
    if (cutoffData && (!storedFilters || Object.keys(storedFilters).length === 0)) {
      const dateFrom = cutoffData.dateRange.dateFrom;
      const dateTo = cutoffData.dateRange.dateTo;

      const initial = {
        DocumentNo: "",
        DateFrom: dateFrom,
        DateTo: dateTo,
        dateTransaction: null,
        filingStatus: [],
        apiFilters: {
          DateFrom: dateFrom,
          DateTo: dateTo,
          DateField: "dateTransaction",
        },
      };

      setStoredFilters(initial);
      setDataFilter({
        documentNo: "",
        dateTransaction: "",
        filingStatus: [],
      });
      setInitialFilters(initial);
    }
  }, [cutoffData, storedFilters, setStoredFilters, setDataFilter]);

  useEffect(() => {
    if (storedFilters?.apiFilters && Object.keys(storedFilters.apiFilters).length > 0) {
    }
  }, [storedFilters?.apiFilters]);

  return (
    <Stack className="h-full m-4">
      <title>Loan Ledger</title>
      <Stack className="bg-white mb-4 w-full h-full p-8 rounded-lg select-none">
        <Flex>
          <Text className="text-xl font-semibold text-[#6d6d6d]">Loan Ledger</Text>
        </Flex>
        <Filter initialFilters={initialFilters} refetchFn={refetch} cutoffData={cutoffData} />

        {refresh ? (
          <Box className="h-full">
            <Loading />
          </Box>
        ) : (
          <Table isLoading={refresh} records={data?.items} columns={headerTable} rowKey={(row) => row.id} onRowClick={() => setOpenDialog("ViewDetails")} />
        )}

        <Pagination
          total={Math.ceil((data?.total ?? 0) / (data?.pageSize ?? 1))}
          pageSize={data?.pageSize ?? 10}
          recordsLength={data?.total ?? 0}
          currentPage={data?.page ?? 1}
          time={time}
          onPageChange={(page) => setStoredPage({ ...storedPage, page })}
          onPageSizeChange={(size) => setStoredPage({ ...storedPage, pageSize: size, page: 1 })}
        />
        <Modal />
      </Stack>
    </Stack>
  );
}
